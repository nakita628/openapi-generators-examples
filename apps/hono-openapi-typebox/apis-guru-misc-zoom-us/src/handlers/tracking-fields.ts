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

export const trackingFieldsHandler = new Hono()
  .get(
    '/tracking_fields',
    describeRoute({
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to list all the tracking fields on your Zoom account.<br><br>\n**Scopes:** `trackingfield:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "total_records": 1,\n  "tracking_fields": [\n  {\n  "id": "3746374637",\n  "field": "Meeting Purpose",\n  "required": true,\n  "visible": false,\n  "recommended_values": [\n    "Support",\n    "Onboarding",\n    "Sales",\n    "Other"\n  ]\n}\n}',
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                    tracking_fields: Type.Optional(
                      Type.Array(
                        Type.Intersect([
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'ID of Tracking Field' })),
                          }),
                          Type.Object(
                            {
                              field: Type.Optional(
                                Type.String({ description: 'Label/ Name for the tracking field.' }),
                              ),
                              recommended_values: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'Array of recommended values',
                                }),
                              ),
                              required: Type.Optional(
                                Type.Boolean({ description: 'Tracking Field Required' }),
                              ),
                              visible: Type.Optional(
                                Type.Boolean({ description: 'Tracking Field Visible' }),
                              ),
                            },
                            { description: 'Tracking Field' },
                          ),
                        ]),
                        { description: 'Array of Tracking Fields' },
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The number of all records available across pages',
                      }),
                    ),
                    tracking_fields: Type.Optional(
                      Type.Array(
                        Type.Intersect([
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'ID of Tracking Field' })),
                          }),
                          Type.Object(
                            {
                              field: Type.Optional(
                                Type.String({ description: 'Label/ Name for the tracking field.' }),
                              ),
                              recommended_values: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'Array of recommended values',
                                }),
                              ),
                              required: Type.Optional(
                                Type.Boolean({ description: 'Tracking Field Required' }),
                              ),
                              visible: Type.Optional(
                                Type.Boolean({ description: 'Tracking Field Visible' }),
                              ),
                            },
                            { description: 'Tracking Field' },
                          ),
                        ]),
                        { description: 'Array of Tracking Fields' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of Tracking Fields returned.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List tracking fields',
      tags: ['TrackingField'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tracking_fields',
    describeRoute({
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to create a new tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldCreate',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Tracking Field ID' })),
                    }),
                    Type.Object(
                      {
                        field: Type.Optional(
                          Type.String({ description: 'Label/ Name for the tracking field.' }),
                        ),
                        recommended_values: Type.Optional(
                          Type.Array(Type.String(), { description: 'Array of recommended values' }),
                        ),
                        required: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Required' }),
                        ),
                        visible: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Visible' }),
                        ),
                      },
                      { description: 'Tracking Field' },
                    ),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Tracking Field ID' })),
                    }),
                    Type.Object(
                      {
                        field: Type.Optional(
                          Type.String({ description: 'Label/ Name for the tracking field.' }),
                        ),
                        recommended_values: Type.Optional(
                          Type.Array(Type.String(), { description: 'Array of recommended values' }),
                        ),
                        required: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Required' }),
                        ),
                        visible: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Visible' }),
                        ),
                      },
                      { description: 'Tracking Field' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nTracking Field created',
          headers: {
            'Content-Location': {
              description: 'Location of created tracking field',
              schema: { type: 'string' },
            },
          },
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a tracking field',
      tags: ['TrackingField'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            field: Type.Optional(
              Type.String({ description: 'Label/ Name for the tracking field.' }),
            ),
            recommended_values: Type.Optional(
              Type.Array(Type.String(), { description: 'Array of recommended values' }),
            ),
            required: Type.Optional(Type.Boolean({ description: 'Tracking Field Required' })),
            visible: Type.Optional(Type.Boolean({ description: 'Tracking Field Visible' })),
          },
          { description: 'Tracking Field' },
        ),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            field: Type.Optional(
              Type.String({ description: 'Label/ Name for the tracking field.' }),
            ),
            recommended_values: Type.Optional(
              Type.Array(Type.String(), { description: 'Array of recommended values' }),
            ),
            required: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            visible: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          { description: 'Tracking Field' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_fields/:fieldId',
    describeRoute({
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br><br> When scheduling a meeting, the tracking field will be included in the meeting options.<br>Use this API to get information on a tracking field.<br><br>\n**Scopes:** `trackingfield:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan\n',
      operationId: 'trackingfieldGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    field: 'Meeting Purpose',
                    id: 'fdfgdfgr23gr1',
                    recommended_values: ['Support', 'Onboarding', 'Sales', 'Other'],
                    required: true,
                    visible: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Tracking Field ID' })),
                    }),
                    Type.Object(
                      {
                        field: Type.Optional(
                          Type.String({ description: 'Label/ Name for the tracking field.' }),
                        ),
                        recommended_values: Type.Optional(
                          Type.Array(Type.String(), { description: 'Array of recommended values' }),
                        ),
                        required: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Required' }),
                        ),
                        visible: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Visible' }),
                        ),
                      },
                      { description: 'Tracking Field' },
                    ),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      id: Type.Optional(Type.String({ description: 'Tracking Field ID' })),
                    }),
                    Type.Object(
                      {
                        field: Type.Optional(
                          Type.String({ description: 'Label/ Name for the tracking field.' }),
                        ),
                        recommended_values: Type.Optional(
                          Type.Array(Type.String(), { description: 'Array of recommended values' }),
                        ),
                        required: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Required' }),
                        ),
                        visible: Type.Optional(
                          Type.Boolean({ description: 'Tracking Field Visible' }),
                        ),
                      },
                      { description: 'Tracking Field' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nTracking Field object returned',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>\nTracking Field not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a tracking field',
      tags: ['TrackingField'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fieldId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracking_fields/:fieldId',
    describeRoute({
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to delete a tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldDelete',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nTracking Field deleted' },
        '404': { description: '**HTTP Status Code:** `404`<br>\nTracking Field not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a tracking field',
      tags: ['TrackingField'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fieldId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_fields/:fieldId',
    describeRoute({
      description:
        '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to update a tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
      operationId: 'trackingfieldUpdate',
      responses: {
        '204': { description: '**HTTP Status Code:** `204`<br>\nTracking Field updated' },
        '404': { description: '**HTTP Status Code:** `404`<br>\nTracking Field not found' },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a tracking field',
      tags: ['TrackingField'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fieldId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            field: Type.Optional(
              Type.String({ description: 'Label/ Name for the tracking field.' }),
            ),
            recommended_values: Type.Optional(
              Type.Array(Type.String(), { description: 'Array of recommended values' }),
            ),
            required: Type.Optional(Type.Boolean({ description: 'Tracking Field Required' })),
            visible: Type.Optional(Type.Boolean({ description: 'Tracking Field Visible' })),
          },
          { description: 'Tracking Field' },
        ),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            field: Type.Optional(
              Type.String({ description: 'Label/ Name for the tracking field.' }),
            ),
            recommended_values: Type.Optional(
              Type.Array(Type.String(), { description: 'Array of recommended values' }),
            ),
            required: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            visible: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          { description: 'Tracking Field' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
