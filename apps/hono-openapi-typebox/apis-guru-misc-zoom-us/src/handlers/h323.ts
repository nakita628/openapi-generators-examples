import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        devices: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Device ID.' })),
                              }),
                              Type.Object(
                                {
                                  encryption: Type.Union(
                                    [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
                                    {
                                      description:
                                        'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                                    },
                                  ),
                                  ip: Type.String({ description: 'Device IP.' }),
                                  name: Type.String({ maxLength: 64, description: 'Device name.' }),
                                  protocol: Type.Union(
                                    [Type.Literal('H.323'), Type.Literal('SIP')],
                                    {
                                      description:
                                        'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                                    },
                                  ),
                                },
                                { description: 'The H.323/SIP device object.' },
                              ),
                            ]),
                            { description: 'List of H.323/SIP Device objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'List of H.323/SIP Devices.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        devices: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Device ID.' })),
                              }),
                              Type.Object(
                                {
                                  encryption: Type.Union(
                                    [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
                                    {
                                      description:
                                        'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                                    },
                                  ),
                                  ip: Type.String({ description: 'Device IP.' }),
                                  name: Type.String({ maxLength: 64, description: 'Device name.' }),
                                  protocol: Type.Union(
                                    [Type.Literal('H.323'), Type.Literal('SIP')],
                                    {
                                      description:
                                        'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                                    },
                                  ),
                                },
                                { description: 'The H.323/SIP device object.' },
                              ),
                            ]),
                            { description: 'List of H.323/SIP Device objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'List of H.323/SIP Devices.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({ id: Type.Optional(Type.String({ description: 'Device ID.' })) }),
                    Type.Object(
                      {
                        encryption: Type.Union(
                          [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
                          {
                            description:
                              'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                          },
                        ),
                        ip: Type.String({ description: 'Device IP.' }),
                        name: Type.String({ maxLength: 64, description: 'Device name.' }),
                        protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
                          description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                        }),
                      },
                      { description: 'The H.323/SIP device object.' },
                    ),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({ id: Type.Optional(Type.String({ description: 'Device ID.' })) }),
                    Type.Object(
                      {
                        encryption: Type.Union(
                          [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
                          {
                            description:
                              'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                          },
                        ),
                        ip: Type.String({ description: 'Device IP.' }),
                        name: Type.String({ maxLength: 64, description: 'Device name.' }),
                        protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
                          description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                        }),
                      },
                      { description: 'The H.323/SIP device object.' },
                    ),
                  ]),
                ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            encryption: Type.Union(
              [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
              { description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.' },
            ),
            ip: Type.String({ description: 'Device IP.' }),
            name: Type.String({ maxLength: 64, description: 'Device name.' }),
            protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
              description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
            }),
          },
          { description: 'The H.323/SIP device object.' },
        ),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            encryption: Type.Union(
              [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
              { description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.' },
            ),
            ip: Type.String({ description: 'Device IP.' }),
            name: Type.String({ maxLength: 64, description: 'Device name.' }),
            protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
              description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
            }),
          },
          { description: 'The H.323/SIP device object.' },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            encryption: Type.Union(
              [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
              { description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.' },
            ),
            ip: Type.String({ description: 'Device IP.' }),
            name: Type.String({ maxLength: 64, description: 'Device name.' }),
            protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
              description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
            }),
          },
          { description: 'The H.323/SIP device object.' },
        ),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            encryption: Type.Union(
              [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
              { description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.' },
            ),
            ip: Type.String({ description: 'Device IP.' }),
            name: Type.String({ maxLength: 64, description: 'Device name.' }),
            protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
              description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
            }),
          },
          { description: 'The H.323/SIP device object.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
