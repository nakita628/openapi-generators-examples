import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AppPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of APPROVED or SUSPENDED apps',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          userId: Schema.optionalKey(Schema.String),
          isOwner: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Adds a new app for this developer',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          name: Schema.String,
          type: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.String),
          restrict: Schema.optionalKey(Schema.String),
          allow: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
        }),
      ),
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AppSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single APPROVED or SUSPENDED app',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ safeName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          trackViews: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(SearchPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Searches through the text of fields to find APPROVED or SUSPENDED apps',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          text: Schema.String,
          fields: Schema.String,
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          userId: Schema.optionalKey(Schema.String),
          isOwned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(VersionPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of AppVersions',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          developerId: Schema.optionalKey(Schema.String),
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AppSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single APPROVED or SUSPENDED app',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          trackViews: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ developerId: Schema.String, version: Schema.String }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          autoApprove: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single AppVersion',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.optionalKey(Schema.String) })),
    ),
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the app or creates a new version',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, version: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.String),
          restrict: Schema.optionalKey(Schema.String),
          allow: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          approvalRequired: Schema.optionalKey(Schema.String),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, version: Schema.String })),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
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
        default: {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the app fields or creates a new version',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String, version: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.String),
          restrict: Schema.optionalKey(Schema.String),
          allow: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          approvalRequired: Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developerId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals(['inReview', 'approved', 'suspended', 'rejected']),
          ),
          modifiedBy: Schema.Literals(['developer', 'administrator']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('administrator')),
          ),
          reason: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
