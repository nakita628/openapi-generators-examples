import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const applicationsHandler = new Hono()
  .get(
    '/applications/:applicationId/authorizations',
    describeRoute({
      description:
        '__Activity name :__ GetApplicationAuthorizationsByApplicationId\n\nGet the authorizations of the application.\nWe expose which activities are accessable by the application and which "rechten" and "producten" are required for the user/employer to enable those activities.\n',
      operationId: 'GetApplicationAuthorizationsByApplicationId',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                type(
                  type(
                    type({
                      'version?': type({
                        'obsoleteDate?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        )
                          .or('null')
                          .describe(
                            'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                          ),
                        'resourceVersion?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ).describe('The resource version of the object in the response'),
                      }),
                    }).describe('The version of the resource'),
                  ).and(
                    type({
                      'messages?': type(
                        type({
                          'code?': type(
                            'number.integer >= -2147483648 & number.integer <= 2147483647',
                          ).describe('Identifying code for the message'),
                          'description?': type('string').describe('Describes the message'),
                          'id?': type('string.uuid | null').describe(
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                          ),
                          'properties?': type('string[]').describe(
                            'An array that can contain additional information',
                          ),
                          'type?': type('string').describe(
                            'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                          ),
                        }),
                      ).array(),
                    }).describe(
                      'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    ),
                  ),
                ).and(
                  type({
                    '_embedded?': type(
                      type({
                        'activity?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('name of the activity'),
                        'allowedRoles?': type(
                          type({
                            'description?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('description of the role'),
                            'id?': type('string.uuid')
                              .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                              .describe('The unique identifier of an object (GUID/UUID)'),
                          }),
                        )
                          .array()
                          .describe(
                            'Authorization is done based on a OR principle. The user has to have one of the listed roles the have access to the activity.',
                          ),
                        'displayName?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('description of the activity'),
                        'id?': type('string.uuid')
                          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .describe('The unique identifier of an object (GUID/UUID)'),
                        'requiredEmployerModules?': type(
                          type({
                            'description?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('description of the authorization (recht in loket)'),
                            'id?': type('string.uuid')
                              .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                              .describe('The unique identifier of an object (GUID/UUID)'),
                          }),
                        )
                          .array()
                          .describe(
                            'Authorization is done based on a OR principle. The employer has to have one of the listed modules the have access to the activity.',
                          ),
                        'requiredUserAuthorizations?': type(
                          type({
                            'availableForEmployerUser?': type('boolean').describe(
                              'Indicates if the authorization is available for an employer user',
                            ),
                            'description?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('description of the authorization (recht in loket)'),
                            'id?': type('string.uuid')
                              .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                              .describe('The unique identifier of an object (GUID/UUID)'),
                          }),
                        )
                          .array()
                          .describe(
                            'Authorization is done based on a OR principle. The user has to have one of the listed authorizations the have access to the activity.',
                          ),
                      }),
                    ).array(),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      'version?': type({
                        'obsoleteDate?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        )
                          .or('null')
                          .describe(
                            'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                          ),
                        'resourceVersion?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ).describe('The resource version of the object in the response'),
                      }),
                    }).describe('The version of the resource'),
                  ).and(
                    type({
                      'messages?': type(
                        type({
                          'code?': type(
                            'number.integer >= -2147483648 & number.integer <= 2147483647',
                          ).describe('Identifying code for the message'),
                          'description?': type('string').describe('Describes the message'),
                          'id?': type('string.uuid | null').describe(
                            'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                          ),
                          'properties?': type('string[]').describe(
                            'An array that can contain additional information',
                          ),
                          'type?': type('string').describe(
                            'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                          ),
                        }),
                      ).array(),
                    }).describe(
                      'a broken business rule indacateds that the given payload is not valide',
                    ),
                  ),
                ).and(type({ 'content?': type({}) })),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Authorizations for the application',
      tags: ['Application'],
    }),
    validator('param', type({ applicationId: 'string.uuid' })),
    validator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:applicationId/logo',
    describeRoute({
      description:
        '__Activity name :__ GetApplicationLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
      operationId: 'GetApplicationLogo',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(type('File')) },
            'image/jpg': { schema: resolver(type('File')) },
            'image/png': { schema: resolver(type('File')) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Download the application logo',
      tags: ['Application'],
    }),
    validator('param', type({ applicationId: 'string.uuid' })),
    validator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
