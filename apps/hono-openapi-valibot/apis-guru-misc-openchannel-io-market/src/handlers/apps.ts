import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AppSchema,
  AppPagesSchema,
  AppVersionSchema,
  SearchPagesSchema,
  VersionPagesSchema,
} from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n- If no query is specified, returns all APPROVED or SUSPENDED apps within the marketplace\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(AppPagesSchema) } }, description: 'OK' },
      },
      summary: 'Returns a paginated list of APPROVED or SUSPENDED apps',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          userId: v.string(),
          isOwner: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    describeRoute({
      description:
        "- This method is called on behalf of a developer.\n- Price is required if the model is 'single' or 'recurring'\n- Returns the newly created app\n",
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '409': { description: 'Already Exists - An app with this name already exists' },
        default: { content: { '*/*': { schema: resolver(AppVersionSchema) } }, description: 'OK' },
      },
      summary: 'Adds a new app for this developer',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      v.object({
        developerId: v.string(),
        name: v.string(),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/bySafeName/:safeName',
    describeRoute({
      description: "- A 'view' event is recorded when trackViews is set to true\n",
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The App is either restricted or was not found' },
        default: { content: { '*/*': { schema: resolver(AppSchema) } }, description: 'OK' },
      },
      summary: 'Returns a single APPROVED or SUSPENDED app',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ safeName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.string(),
          trackViews: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/textSearch',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(SearchPagesSchema) } }, description: 'OK' },
      },
      summary: 'Searches through the text of fields to find APPROVED or SUSPENDED apps',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      v.object({
        query: v.optional(v.string()),
        text: v.string(),
        fields: v.string(),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        userId: v.optional(v.string()),
        isOwned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/versions',
    describeRoute({
      description:
        '- Results are paginated when limit is set, otherwise all results are returned\n- If no query is specified, returns all AppVersions within the marketplace\n- Only returns AppVersions owned by this developer\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(VersionPagesSchema) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of AppVersions',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          developerId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId',
    describeRoute({
      description: "- A 'view' event is recorded when trackViews is set to true\n",
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The App is either restricted or was not found' },
        default: { content: { '*/*': { schema: resolver(AppSchema) } }, description: 'OK' },
      },
      summary: 'Returns a single APPROVED or SUSPENDED app',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.string(),
          trackViews: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId',
    describeRoute({
      description: '- This method is called on behalf of a developer.\n',
      responses: { '404': { description: 'Not Found - App is not found' } },
      summary: 'Removes app and all versions',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ appId: v.string() })),
    validator('query', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/live',
    describeRoute({
      description: '- This method is called on behalf of a developer.\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App is not found' },
      },
      summary: 'Change the live app to another, previously approved version',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ appId: v.string() })),
    validator('query', v.object({ developerId: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/publish',
    describeRoute({
      description:
        '- This method is called on behalf of a developer. \n- Only effects the current working version of the app.\n',
      responses: {
        '202': { description: 'Accepted - Publishing succeeded but there are restrictions' },
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App was not found' },
        '409': { description: 'Conflict - An app with that name already exists' },
      },
      summary: 'Publishes the current working version of the app to the marketplace',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
      'query',
      v.object({
        developerId: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        autoApprove: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/versions/:version',
    describeRoute({
      description: '- Only returns AppVersions owned by this developer\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The App or version number was not found' },
        default: { content: { '*/*': { schema: resolver(AppVersionSchema) } }, description: 'OK' },
      },
      summary: 'Returns a single AppVersion',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      v.object({
        appId: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ developerId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version',
    describeRoute({
      description:
        "- This method is called on behalf of a developer.\n- Price and is required if the model is 'single' or 'recurring'\n- Returns the newly updated app\n- This endpoint replaces the entire object to match the request (absolute update). In contrast, the PATCH version of this endpoint updates only the fields provided in the request (relative update).\n",
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App is not found' },
        '409': { description: 'Already Exists - An app with this name already exists' },
        default: { content: { '*/*': { schema: resolver(AppVersionSchema) } }, description: 'OK' },
      },
      summary: 'Updates the app or creates a new version',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ appId: v.string(), version: v.string() })),
    validator(
      'query',
      v.object({
        developerId: v.string(),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
        approvalRequired: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/versions/:version',
    describeRoute({
      description: '- This method is called on behalf of a developer.\n',
      responses: { '404': { description: 'Not Found - App is not found' } },
      summary: 'Removes AppVersion',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ appId: v.string(), version: v.string() })),
    validator('query', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:appId/versions/:version',
    describeRoute({
      description:
        "- This method is called on behalf of a developer.\n- Price and is required if the model is 'single' or 'recurring'\n- Returns the newly updated app\n- This endpoint updates only the fields provided in the request (relative update). In contrast, the POST version of this method replaces the entire object to match the request (absolute update). \n",
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App is not found' },
        '409': { description: 'Already Exists - An app with this name already exists' },
        default: { content: { '*/*': { schema: resolver(AppVersionSchema) } }, description: 'OK' },
      },
      summary: 'Updates the app fields or creates a new version',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', v.object({ appId: v.string(), version: v.string() })),
    validator(
      'query',
      v.object({
        developerId: v.string(),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
        approvalRequired: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version/status',
    describeRoute({
      description:
        'Only certain status changes are allowed. For instance, a developer is only able to suspend and unsuspend their app (which must already be approved). See here for a state change diagram of allowed status changes for administrators: https://support.openchannel.io/documentation/api/#415-apps-status-change\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App is not found' },
        '412': {
          description:
            "Precondition Failed - The app's new status is not valid because of the app's current status",
        },
      },
      summary: 'Allows a developer or administrator to change the status of apps',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      v.object({
        appId: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        developerId: v.optional(v.string()),
        status: v.optional(v.picklist(['inReview', 'approved', 'suspended', 'rejected'])),
        modifiedBy: v.optional(v.picklist(['developer', 'administrator']), 'administrator'),
        reason: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
