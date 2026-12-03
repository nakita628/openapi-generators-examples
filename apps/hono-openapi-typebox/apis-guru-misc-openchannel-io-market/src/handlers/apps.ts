import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppSchema,
  AppPagesSchema,
  AppVersionSchema,
  SearchPagesSchema,
  VersionPagesSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AppPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of APPROVED or SUSPENDED apps',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userId: Type.Optional(Type.String()),
          isOwner: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Adds a new app for this developer',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          developerId: Type.String(),
          name: Type.String(),
          type: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
          attributes: Type.Optional(Type.String()),
          restrict: Type.Optional(Type.String()),
          allow: Type.Optional(Type.String()),
          access: Type.Optional(Type.String()),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AppSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single APPROVED or SUSPENDED app',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ safeName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String()),
          trackViews: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(SearchPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Searches through the text of fields to find APPROVED or SUSPENDED apps',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          text: Type.String(),
          fields: Type.String(),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userId: Type.Optional(Type.String()),
          isOwned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(VersionPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of AppVersions',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          developerId: Type.Optional(Type.String()),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AppSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single APPROVED or SUSPENDED app',
      tags: ['apps : Find and modify apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String()),
          trackViews: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ developerId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ developerId: Type.String(), version: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          developerId: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          autoApprove: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single AppVersion',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ developerId: Type.Optional(Type.String()) })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the app or creates a new version',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ appId: Type.String(), version: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          developerId: Type.String(),
          name: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
          attributes: Type.Optional(Type.String()),
          restrict: Type.Optional(Type.String()),
          allow: Type.Optional(Type.String()),
          access: Type.Optional(Type.String()),
          approvalRequired: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ appId: Type.String(), version: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ developerId: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AppVersionSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the app fields or creates a new version',
      tags: ['apps : Find and modify apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ appId: Type.String(), version: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          developerId: Type.String(),
          name: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
          attributes: Type.Optional(Type.String()),
          restrict: Type.Optional(Type.String()),
          allow: Type.Optional(Type.String()),
          access: Type.Optional(Type.String()),
          approvalRequired: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          developerId: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('inReview'),
              Type.Literal('approved'),
              Type.Literal('suspended'),
              Type.Literal('rejected'),
            ]),
          ),
          modifiedBy: Type.Optional(
            Type.Union([Type.Literal('developer'), Type.Literal('administrator')], {
              default: 'administrator',
            }),
          ),
          reason: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
