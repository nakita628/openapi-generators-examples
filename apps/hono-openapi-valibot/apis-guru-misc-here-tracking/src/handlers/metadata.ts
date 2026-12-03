import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const metadataHandler = new Hono()
  .post(
    '/metadata/v2/devices/batch',
    describeRoute({
      description:
        'Gets a batch of metadata of multiple devices or shipments. The device or shipment IDs are specified in the request body.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                  v.object({
                    data: v.array(
                      v.strictObject({
                        data: v.pipe(
                          v.object({}),
                          v.description('Metadata JSON object\n'),
                          v.metadata({ examples: [{ priority: 'high' }] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ]),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully retrieved.\n',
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
      summary: 'Gets a batch of metadata of multiple devices or shipments',
      tags: ['Metadata'],
    }),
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
    validator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            ),
          ),
        ),
        v.metadata({
          examples: [
            [
              'HERE-d0c29690-5d26-4cf1-a37e-b7816e72cb99',
              'SHP-ff92eda0-3114-4640-b7e6-4ba641ae1124',
            ],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/devices/:trackingId',
    describeRoute({
      description:
        'Gets metadata of a device or a shipment identified by the `trackingId` or the `shipmentId`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.pipe(
                    v.object({}),
                    v.description('Metadata JSON object\n'),
                    v.metadata({ examples: [{ priority: 'high' }] }),
                  ),
                  id: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                    ),
                  ),
                }),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully retrieved.\n',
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
      summary: 'Gets metadata of a device or a shipment',
      tags: ['Metadata'],
    }),
    validator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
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
  .put(
    '/metadata/v2/devices/:trackingId',
    describeRoute({
      description:
        "Updates the metadata object of the device or a shipment identified by the `trackingId` or the `shipmentId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.pipe(
                    v.object({}),
                    v.description('Metadata JSON object\n'),
                    v.metadata({ examples: [{ priority: 'high' }] }),
                  ),
                  id: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                    ),
                  ),
                }),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully updated.\n',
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
      summary: 'Creates or updates metadata of a device or a shipment',
      tags: ['Metadata'],
    }),
    validator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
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
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/devices/:trackingId',
    describeRoute({
      description:
        'Deletes all the metadata of the device or a shipment identified by the `trackingId` or the `shipmentId`.\n',
      responses: {
        '204': { description: 'Successful (no content)' },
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
      summary: 'Deletes all metadata of a device or a shipment',
      tags: ['Metadata'],
    }),
    validator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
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
  .post(
    '/metadata/v2/geofences/batch',
    describeRoute({
      description:
        'Gets a batch of metadata of multiple geofences. The geofences IDs are specified in the request body.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                  v.object({
                    data: v.array(
                      v.strictObject({
                        data: v.pipe(
                          v.object({}),
                          v.description('Metadata JSON object\n'),
                          v.metadata({ examples: [{ priority: 'high' }] }),
                        ),
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Geofence ID'),
                        ),
                      }),
                    ),
                  }),
                ]),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully retrieved.\n',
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
      summary: 'Gets a batch of metadata of multiple geofences',
      tags: ['Metadata'],
    }),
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
    validator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
        ),
        v.metadata({
          examples: [
            ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/geofences/:geofenceId',
    describeRoute({
      description: 'Gets metadata of the geofence identified by the `geofenceId`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.pipe(
                    v.object({}),
                    v.description('Metadata JSON object\n'),
                    v.metadata({ examples: [{ priority: 'high' }] }),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Geofence ID'),
                  ),
                }),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully retrieved.\n',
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
      summary: 'Gets metadata of a geofence',
      tags: ['Metadata'],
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
    '/metadata/v2/geofences/:geofenceId',
    describeRoute({
      description:
        "Updates the metadata object of the geofence identified by the `geofenceId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.pipe(
                    v.object({}),
                    v.description('Metadata JSON object\n'),
                    v.metadata({ examples: [{ priority: 'high' }] }),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Geofence ID'),
                  ),
                }),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully updated.\n',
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
      summary: 'Creates or updates metadata of a geofence',
      tags: ['Metadata'],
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
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/geofences/:geofenceId',
    describeRoute({
      description: 'Deletes all the metadata of the geofence identified by the `geofenceId`.\n',
      responses: {
        '204': { description: 'Successful (no content)' },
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
      summary: 'Deletes all metadata of a geofence',
      tags: ['Metadata'],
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
  .get(
    '/metadata/v2/health',
    describeRoute({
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
      tags: ['Metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/v2/sensorRules/batch',
    describeRoute({
      description:
        'Gets a batch of metadata of multiple sensor rules. The sensor rules IDs are specified in the request body.',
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
                    v.object({
                      data: v.array(
                        v.strictObject({
                          data: v.pipe(
                            v.object({}),
                            v.description('Metadata JSON object\n'),
                            v.metadata({ examples: [{ priority: 'high' }] }),
                          ),
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('Sensor rule ID'),
                          ),
                        }),
                      ),
                    }),
                  ]),
                  v.metadata({
                    examples: [
                      {
                        count: 2,
                        data: [
                          {
                            data: { blob: 'SEVSRSBUcmFja2luZw==' },
                            id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3',
                          },
                          {
                            data: { externalId: 'EXT-1234' },
                            id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3',
                          },
                        ],
                        pageToken: '018ffffea253d64ba',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully retrieved.\n',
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
      summary: 'Gets a batch of metadata for multiple sensor rules',
      tags: ['Metadata'],
    }),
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
    validator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Sensor rule ID'),
          ),
        ),
        v.metadata({
          examples: [
            ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/sensorRules/:sensorRuleId',
    describeRoute({
      description: 'Gets metadata of the sensor rule identified by the `sensorRuleId`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.pipe(
                    v.object({}),
                    v.description('Metadata JSON object\n'),
                    v.metadata({ examples: [{ priority: 'high' }] }),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Sensor rule ID'),
                  ),
                }),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully retrieved.\n',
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
      summary: 'Gets metadata of a sensor rule',
      tags: ['Metadata'],
    }),
    validator(
      'param',
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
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
    '/metadata/v2/sensorRules/:sensorRuleId',
    describeRoute({
      description:
        "Updates the metadata object of the sensor rule identified by the `sensorRuleId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.pipe(
                    v.object({}),
                    v.description('Metadata JSON object\n'),
                    v.metadata({ examples: [{ priority: 'high' }] }),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Sensor rule ID'),
                  ),
                }),
              ),
            },
          },
          description: 'Successful\n\nThe metadata was successfully updated.\n',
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
      summary: 'Creates or updates metadata of a sensor rule',
      tags: ['Metadata'],
    }),
    validator(
      'param',
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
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
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/sensorRules/:sensorRuleId',
    describeRoute({
      description: 'Delete all the metadata of the sensor rule identified by the `sensorRuleId`.\n',
      responses: {
        '204': { description: 'Successful (no content)' },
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
      summary: 'Deletes all metadata of a sensor rule',
      tags: ['Metadata'],
    }),
    validator(
      'param',
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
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
  .get(
    '/metadata/v2/version',
    describeRoute({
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
      tags: ['Metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
