import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const geofenceAssociationsHandler = new Hono()
  .get(
    '/geofence-associations/v2/health',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({ message: v.pipe(v.string(), v.description('Health status')) }),
                  ),
                  v.metadata({ examples: [{ message: 'healthy' }] }),
                ),
              ),
            },
          },
          description: 'OK\n\nThe service is performing as expected\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service health',
      tags: ['Geofence Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofence-associations/v2/version',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
              },
            },
          },
          description: 'Success\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service version',
      tags: ['Geofence Associations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geofence-associations/v2/:geofenceId/devices',
    describeRoute({
      deprecated: true,
      description: 'Returns all devices associated with the geofence `geofenceId`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.object({
                      count: v.pipe(
                        v.optional(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                          100,
                        ),
                        v.description('The number of items in the response.'),
                      ),
                      pageToken: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'A token that can be used to retrieve the next page of the response.',
                          ),
                        ),
                      ),
                    }),
                    v.partial(
                      v.object({
                        data: v.array(
                          v.pipe(
                            v.object({
                              appId: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(8)),
                                  v.description(
                                    'Virtual device application ID, only present when the device is virtual',
                                  ),
                                ),
                              ),
                              externalId: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                  v.description(
                                    'Virtual device external ID, only present when the device is virtual',
                                  ),
                                ),
                              ),
                              trackingId: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                v.description(
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                                ),
                              ),
                            }),
                            v.description('Response body contains a single device object.\n'),
                          ),
                        ),
                      }),
                    ),
                  ]),
                  v.description(
                    'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
                  ),
                ),
              ),
            },
          },
          description: 'Successful',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all devices associated with a geofence',
      tags: ['Geofence Associations'],
    }),
    validator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        pageToken: v.optional(v.string()),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    describeRoute({
      deprecated: true,
      description:
        'Associates the device with `trackingId` to the geofence with `geofenceId`. \nWhenever the device enters or exits the associated geofence, an event is generated.\n',
      responses: {
        '200': { description: 'Successful\n\nDevice was already associated with the geofence\n' },
        '201': {
          description: 'Successful\n\nThe device was successfully associated with the geofence\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Associates a device with a geofence',
      tags: ['Geofence Associations'],
    }),
    validator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    describeRoute({
      deprecated: true,
      description:
        'Deletes an association between the geofence `geofenceId` and the device `trackingId`.\n',
      responses: {
        '204': {
          description: 'Successful (no content)\n\nThe association was successfully removed.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                v.object({
                  code: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('An HTTP status code'),
                  ),
                  details: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'An optional object containing more information about the error',
                      ),
                    ),
                  ),
                  error: v.pipe(v.string(), v.description('An HTTP error description')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('An error ID that allows you to trace the error details'),
                  ),
                  message: v.optional(
                    v.pipe(v.string(), v.description('Descriptive text that explains the error')),
                  ),
                }),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Disassociates a device and a geofence',
      tags: ['Geofence Associations'],
    }),
    validator(
      'param',
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
