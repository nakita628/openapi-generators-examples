import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const h323Handler = new Hono()
  .get(
    '/h323/devices',
    describeRoute({
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to list all H.323/SIP Devices on a Zoom account.<br><br>\n**Scopes:** `h323:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>',
      operationId: 'deviceList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    devices: [
                      {
                        encryption: 'auto',
                        id: 'abceHewahkrehwiK',
                        ip: '127.0.0.1',
                        name: 'api_test_20190508',
                        protocol: 'H.323',
                      },
                    ],
                    page_count: 1,
                    page_number: 1,
                    page_size: 1,
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.pipe(
                      v.object({
                        next_page_token: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            ),
                          ),
                        ),
                        page_count: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of pages returned for the request made.'),
                          ),
                        ),
                        page_number: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 1),
                          v.description(
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          ),
                        ),
                        page_size: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                          v.description('The number of records returned with a single API call.'),
                        ),
                        total_records: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total number of all the records available across pages.',
                            ),
                          ),
                        ),
                      }),
                      v.description('Pagination Object.'),
                    ),
                    v.partial(
                      v.object({
                        devices: v.pipe(
                          v.array(
                            v.intersect([
                              v.partial(
                                v.object({ id: v.pipe(v.string(), v.description('Device ID.')) }),
                              ),
                              v.pipe(
                                v.object({
                                  encryption: v.pipe(
                                    v.picklist(['auto', 'yes', 'no']),
                                    v.description(
                                      'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                                    ),
                                  ),
                                  ip: v.pipe(v.string(), v.description('Device IP.')),
                                  name: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(64)),
                                    v.description('Device name.'),
                                  ),
                                  protocol: v.pipe(
                                    v.picklist(['H.323', 'SIP']),
                                    v.description(
                                      'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                                    ),
                                  ),
                                }),
                                v.description('The H.323/SIP device object.'),
                              ),
                            ]),
                          ),
                          v.description('List of H.323/SIP Device objects.'),
                        ),
                      }),
                    ),
                  ]),
                  v.description('List of H.323/SIP Devices.'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(
                  v.intersect([
                    v.pipe(
                      v.object({
                        next_page_token: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            ),
                          ),
                        ),
                        page_count: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of pages returned for the request made.'),
                          ),
                        ),
                        page_number: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), 1),
                          v.description(
                            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          ),
                        ),
                        page_size: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                          v.description('The number of records returned with a single API call.'),
                        ),
                        total_records: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total number of all the records available across pages.',
                            ),
                          ),
                        ),
                      }),
                      v.description('Pagination Object.'),
                    ),
                    v.partial(
                      v.object({
                        devices: v.pipe(
                          v.array(
                            v.intersect([
                              v.partial(
                                v.object({ id: v.pipe(v.string(), v.description('Device ID.')) }),
                              ),
                              v.pipe(
                                v.object({
                                  encryption: v.pipe(
                                    v.picklist(['auto', 'yes', 'no']),
                                    v.description(
                                      'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                                    ),
                                  ),
                                  ip: v.pipe(v.string(), v.description('Device IP.')),
                                  name: v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(64)),
                                    v.description('Device name.'),
                                  ),
                                  protocol: v.pipe(
                                    v.picklist(['H.323', 'SIP']),
                                    v.description(
                                      'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                                    ),
                                  ),
                                }),
                                v.description('The H.323/SIP device object.'),
                              ),
                            ]),
                          ),
                          v.description('List of H.323/SIP Device objects.'),
                        ),
                      }),
                    ),
                  ]),
                  v.description('List of H.323/SIP Devices.'),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nList of H.323/SIP devices returned.<br>\n**Error Code:** `200`<br>\nNo permission.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List H.323/SIP devices',
      tags: ['Devices'],
    }),
    validator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/h323/devices',
    describeRoute({
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to add a H.323/SIP device to your Zoom account<br><br>\n**Scopes:** `h323:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>',
      operationId: 'deviceCreate',
      responses: {
        '200': { description: '**Error Code:** `200`<br>\nNo permission.' },
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    encryption: 'string',
                    id: 'string',
                    ip: 'string',
                    name: 'string',
                    protocol: 'string',
                  },
                },
              },
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('Device ID.')) })),
                  v.pipe(
                    v.object({
                      encryption: v.pipe(
                        v.picklist(['auto', 'yes', 'no']),
                        v.description(
                          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                        ),
                      ),
                      ip: v.pipe(v.string(), v.description('Device IP.')),
                      name: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(64)),
                        v.description('Device name.'),
                      ),
                      protocol: v.pipe(
                        v.picklist(['H.323', 'SIP']),
                        v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
                      ),
                    }),
                    v.description('The H.323/SIP device object.'),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('Device ID.')) })),
                  v.pipe(
                    v.object({
                      encryption: v.pipe(
                        v.picklist(['auto', 'yes', 'no']),
                        v.description(
                          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                        ),
                      ),
                      ip: v.pipe(v.string(), v.description('Device IP.')),
                      name: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(64)),
                        v.description('Device name.'),
                      ),
                      protocol: v.pipe(
                        v.picklist(['H.323', 'SIP']),
                        v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
                      ),
                    }),
                    v.description('The H.323/SIP device object.'),
                  ),
                ]),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nH.323/SIP device created.',
          headers: {
            'Content-Location': {
              description: 'Location of created device',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `2020`<br>\nH.323 device's display name:{displayName} is already in use.\n",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a H.323/SIP device',
      tags: ['Devices'],
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/h323/devices/:deviceId',
    describeRoute({
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to delete a H.323/SIP device from your Zoom account.<br><br>\n**Scopes:** `h323:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>',
      operationId: 'deviceDelete',
      responses: {
        '200': { description: 'You do not have the permission to delete this device.' },
        '204': { description: 'H.323/SIP device deleted.' },
        '300': { description: 'H.323 device does not exist: {deviceId}.' },
        '404': { description: 'H.323/SIP device not found.' },
      },
      summary: 'Delete a H.323/SIP device',
      tags: ['Devices'],
    }),
    validator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/h323/devices/:deviceId',
    describeRoute({
      description:
        'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to edit information of a H.323/SIP device from your Zoom account.<br><br>\n**Scopes:** `h323:write:admin`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deviceUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nH.323/SIP device updated.' },
        '300': {
          description: '**Error Code:** `300`<br>\nH.323 Device does not exist: {deviceId}.',
        },
        '404': {
          description:
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `2020`<br>\nH.323 device's display name:{displayName} is already in use.\n",
        },
      },
      summary: 'Update a H.323/SIP device',
      tags: ['Devices'],
    }),
    validator('param', v.object({ deviceId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.object({
          encryption: v.pipe(
            v.picklist(['auto', 'yes', 'no']),
            v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
          ),
          ip: v.pipe(v.string(), v.description('Device IP.')),
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
          protocol: v.pipe(
            v.picklist(['H.323', 'SIP']),
            v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
          ),
        }),
        v.description('The H.323/SIP device object.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
