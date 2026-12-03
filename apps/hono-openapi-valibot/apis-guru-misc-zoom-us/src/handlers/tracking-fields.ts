import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.partial(
                    v.object({
                      total_records: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of all records available across pages'),
                      ),
                      tracking_fields: v.pipe(
                        v.array(
                          v.intersect([
                            v.partial(
                              v.object({
                                id: v.pipe(v.string(), v.description('ID of Tracking Field')),
                              }),
                            ),
                            v.pipe(
                              v.partial(
                                v.object({
                                  field: v.pipe(
                                    v.string(),
                                    v.description('Label/ Name for the tracking field.'),
                                  ),
                                  recommended_values: v.pipe(
                                    v.array(v.string()),
                                    v.description('Array of recommended values'),
                                  ),
                                  required: v.pipe(
                                    v.boolean(),
                                    v.description('Tracking Field Required'),
                                  ),
                                  visible: v.pipe(
                                    v.boolean(),
                                    v.description('Tracking Field Visible'),
                                  ),
                                }),
                              ),
                              v.description('Tracking Field'),
                            ),
                          ]),
                        ),
                        v.description('Array of Tracking Fields'),
                      ),
                    }),
                  ),
                  v.description('Tracking Field List'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      total_records: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of all records available across pages'),
                      ),
                      tracking_fields: v.pipe(
                        v.array(
                          v.intersect([
                            v.partial(
                              v.object({
                                id: v.pipe(v.string(), v.description('ID of Tracking Field')),
                              }),
                            ),
                            v.pipe(
                              v.partial(
                                v.object({
                                  field: v.pipe(
                                    v.string(),
                                    v.description('Label/ Name for the tracking field.'),
                                  ),
                                  recommended_values: v.pipe(
                                    v.array(v.string()),
                                    v.description('Array of recommended values'),
                                  ),
                                  required: v.pipe(
                                    v.boolean(),
                                    v.description('Tracking Field Required'),
                                  ),
                                  visible: v.pipe(
                                    v.boolean(),
                                    v.description('Tracking Field Visible'),
                                  ),
                                }),
                              ),
                              v.description('Tracking Field'),
                            ),
                          ]),
                        ),
                        v.description('Array of Tracking Fields'),
                      ),
                    }),
                  ),
                  v.description('Tracking Field List'),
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
                v.intersect([
                  v.partial(
                    v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) }),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        field: v.pipe(
                          v.string(),
                          v.description('Label/ Name for the tracking field.'),
                        ),
                        recommended_values: v.pipe(
                          v.array(v.string()),
                          v.description('Array of recommended values'),
                        ),
                        required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
                        visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
                      }),
                    ),
                    v.description('Tracking Field'),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) }),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        field: v.pipe(
                          v.string(),
                          v.description('Label/ Name for the tracking field.'),
                        ),
                        recommended_values: v.pipe(
                          v.array(v.string()),
                          v.description('Array of recommended values'),
                        ),
                        required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
                        visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
                      }),
                    ),
                    v.description('Tracking Field'),
                  ),
                ]),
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
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.array(v.string()),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
            visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Required'),
            ),
            visible: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Visible'),
            ),
          }),
        ),
        v.description('Tracking Field'),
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
                v.intersect([
                  v.partial(
                    v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) }),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        field: v.pipe(
                          v.string(),
                          v.description('Label/ Name for the tracking field.'),
                        ),
                        recommended_values: v.pipe(
                          v.array(v.string()),
                          v.description('Array of recommended values'),
                        ),
                        required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
                        visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
                      }),
                    ),
                    v.description('Tracking Field'),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) }),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        field: v.pipe(
                          v.string(),
                          v.description('Label/ Name for the tracking field.'),
                        ),
                        recommended_values: v.pipe(
                          v.array(v.string()),
                          v.description('Array of recommended values'),
                        ),
                        required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
                        visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
                      }),
                    ),
                    v.description('Tracking Field'),
                  ),
                ]),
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
    validator('param', v.object({ fieldId: v.string() })),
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
    validator('param', v.object({ fieldId: v.string() })),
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
    validator('param', v.object({ fieldId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.array(v.string()),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
            visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Required'),
            ),
            visible: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Tracking Field Visible'),
            ),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
