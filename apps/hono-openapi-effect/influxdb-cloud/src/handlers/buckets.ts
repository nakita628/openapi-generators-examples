import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PostBucketRequestSchema,
  BucketSchema,
  BucketsSchema,
  PatchBucketRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ErrorSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  MeasurementSchemaSchema,
  MeasurementSchemaCreateRequestSchema,
  MeasurementSchemaListSchema,
  MeasurementSchemaUpdateRequestSchema,
  AuthorizationErrorResponse,
  BadRequestErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
} from '../components'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    describeRoute({
      operationId: 'GetBuckets',
      tags: ['Buckets'],
      summary: 'List buckets',
      description:
        'Lists [buckets](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#bucket).\n\nInfluxDB retrieves buckets owned by the\n[organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nassociated with the authorization\n([API token](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token)).\nTo limit which buckets are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all buckets up to the\ndefault `limit`.\n\n#### InfluxDB OSS\n\n- If you use an _[operator token](https://docs.influxdata.com/influxdb/cloud/security/tokens/#operator-token)_\n  to authenticate your request, InfluxDB retrieves resources for _all\n  organizations_ in the instance.\n  To retrieve resources for only a specific organization, use the\n  `org` parameter or the `orgID` parameter to specify the organization.\n\n#### Required permissions\n\n| Action                    | Permission required |\n|:--------------------------|:--------------------|\n| Retrieve _user buckets_   | `read-buckets`      |\n| Retrieve [_system buckets_](https://docs.influxdata.com/influxdb/cloud/reference/internals/system-buckets/) | `read-orgs`         |\n\n#### Related Guides\n\n- [Manage buckets](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/)\n',
      responses: {
        '200': {
          description: 'Success.\nThe response body contains a list of `buckets`.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketsSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: {
                      self: '/api/v2/buckets?descending=false&limit=20&name=_monitoring&offset=0&orgID=ORG_ID',
                    },
                    buckets: [
                      {
                        id: '77ca9dace40a9bfc',
                        orgID: 'INFLUX_ORG_ID',
                        type: 'system',
                        schemaType: 'implicit',
                        description: 'System bucket for monitoring logs',
                        name: '_monitoring',
                        retentionRules: [{ type: 'expire', everySeconds: 604800 }],
                        createdAt: '2022-03-15T17:22:33.72617939Z',
                        updatedAt: '2022-03-15T17:22:33.726179487Z',
                        links: {
                          labels: '/api/v2/buckets/77ca9dace40a9bfc/labels',
                          members: '/api/v2/buckets/77ca9dace40a9bfc/members',
                          org: '/api/v2/orgs/INFLUX_ORG_ID',
                          owners: '/api/v2/buckets/77ca9dace40a9bfc/owners',
                          self: '/api/v2/buckets/77ca9dace40a9bfc',
                          write: '/api/v2/write?org=ORG_ID&bucket=77ca9dace40a9bfc',
                        },
                        labels: [],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          after: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets',
    describeRoute({
      operationId: 'PostBuckets',
      tags: ['Buckets'],
      summary: 'Create a bucket',
      description:
        'Creates a [bucket](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#bucket)\nand returns the bucket resource.\nThe default data\n[retention period](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#retention-period)\nis 30 days.\n\n#### InfluxDB OSS\n\n- A single InfluxDB OSS instance supports active writes or queries for\napproximately 20 buckets across all organizations at a given time.\nReading or writing to more than 20 buckets at a time can adversely affect\nperformance.\n\n#### Limitations\n\n- InfluxDB Cloud Free Plan allows users to create up to two buckets.\nExceeding the bucket quota will result in an HTTP `403` status code.\nFor additional information regarding InfluxDB Cloud offerings, see\n[InfluxDB Cloud Pricing](https://www.influxdata.com/influxdb-cloud-pricing/).\n\n#### Related Guides\n\n- [Create a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/create-bucket/)\n- [Create bucket CLI reference](https://docs.influxdata.com/influxdb/cloud/reference/cli/influx/bucket/create)\n',
      responses: {
        '201': {
          description: 'Success.\nThe bucket is created.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketSchema)),
              examples: {
                successResponse: {
                  value: {
                    id: '37407e232b3911d8',
                    orgID: 'INFLUX_ORG_ID',
                    type: 'user',
                    schemaType: 'implicit',
                    description: 'A bucket holding air sensor data',
                    name: 'air_sensor',
                    retentionRules: [{ type: 'expire', everySeconds: 2592000 }],
                    createdAt: '2022-08-03T23:04:41.073704121Z',
                    updatedAt: '2022-08-03T23:04:41.073704228Z',
                    links: {
                      labels: '/api/v2/buckets/37407e232b3911d8/labels',
                      members: '/api/v2/buckets/37407e232b3911d8/members',
                      org: '/api/v2/orgs/INFLUX_ORG_ID',
                      owners: '/api/v2/buckets/37407e232b3911d8/owners',
                      self: '/api/v2/buckets/37407e232b3911d8',
                      write: '/api/v2/write?org=INFLUX_ORG_ID&bucket=37407e232b3911d8',
                    },
                    labels: [],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden.\nThe bucket quota is exceeded.\n',
          headers: {
            'X-Platform-Error-Code': {
              description: 'The reason for the error.\n',
              schema: { type: 'string', example: 'forbidden' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                quotaExceeded: {
                  summary: 'Bucket quota exceeded',
                  value: { code: 'forbidden', message: 'creating bucket would exceed quota' },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity.\nThe request body failed validation.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostBucketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID',
    describeRoute({
      operationId: 'GetBucketsID',
      tags: ['Buckets'],
      summary: 'Retrieve a bucket',
      description:
        'Retrieves a bucket.\n\nUse this endpoint to retrieve information for a specific bucket.\n',
      responses: {
        '200': {
          description: 'Success.\nThe response body contains the bucket information.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketSchema)),
              examples: {
                successResponse: {
                  value: {
                    id: '37407e232b3911d8',
                    orgID: 'bea7ea952287f70d',
                    type: 'user',
                    schemaType: 'implicit',
                    description: 'bucket for air sensor data',
                    name: 'air-sensor',
                    retentionRules: [{ type: 'expire', everySeconds: 2592000 }],
                    createdAt: '2022-08-03T23:04:41.073704121Z',
                    updatedAt: '2022-08-03T23:04:41.073704228Z',
                    links: {
                      labels: '/api/v2/buckets/37407e232b3911d8/labels',
                      members: '/api/v2/buckets/37407e232b3911d8/members',
                      org: '/api/v2/orgs/INFLUX_ORG_ID',
                      owners: '/api/v2/buckets/37407e232b3911d8/owners',
                      self: '/api/v2/buckets/37407e232b3911d8',
                      write: '/api/v2/write?org=INFLUX_ORG_ID&bucket=37407e232b3911d8',
                    },
                    labels: [],
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description: 'Not found.\nBucket not found.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: "The requested bucket wasn't found.\n",
                  value: { code: 'not found', message: 'bucket not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID',
    describeRoute({
      operationId: 'DeleteBucketsID',
      tags: ['Buckets'],
      summary: 'Delete a bucket',
      description:
        'Deletes a bucket and all associated records.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one bucket can be deleted per request.\n\n#### Related Guides\n\n- [Delete a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/delete-bucket/#delete-a-bucket-in-the-influxdb-ui)\n',
      responses: {
        '204': {
          description:
            'Success.\n\n#### InfluxDB Cloud\n  - The bucket is queued for deletion.\n\n#### InfluxDB OSS\n  - The bucket is deleted.\n',
        },
        '400': {
          description: 'Bad Request.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidID: {
                  summary: 'Invalid ID.\n',
                  value: { code: 'invalid', message: 'id must have a length of 16 bytes' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description: 'Not found.\nBucket not found.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: 'The requested bucket was not found.\n',
                  value: { code: 'not found', message: 'bucket not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID',
    describeRoute({
      operationId: 'PatchBucketsID',
      tags: ['Buckets'],
      summary: 'Update a bucket',
      description:
        "Updates a bucket.\n\nUse this endpoint to update properties\n(`name`, `description`, and `retentionRules`) of a bucket.\n\n#### InfluxDB Cloud\n\n- Requires the `retentionRules` property in the request body. If you don't\nprovide `retentionRules`, InfluxDB responds with an HTTP `403` status code.\n\n#### InfluxDB OSS\n\n- Doesn't require `retentionRules`.\n\n#### Related Guides\n\n- [Update a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/update-bucket/)\n",
      responses: {
        '200': {
          description: 'An updated bucket',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketSchema)),
              examples: {
                successResponse: {
                  value: {
                    id: '37407e232b3911d8',
                    orgID: 'INFLUX_ORG_ID',
                    type: 'user',
                    schemaType: 'implicit',
                    description: 'bucket holding air sensor data',
                    name: 'air_sensor',
                    retentionRules: [{ type: 'expire', everySeconds: 2592000 }],
                    createdAt: '2022-08-03T23:04:41.073704121Z',
                    updatedAt: '2022-08-07T22:49:49.422962913Z',
                    links: {
                      labels: '/api/v2/buckets/37407e232b3911d8/labels',
                      members: '/api/v2/buckets/37407e232b3911d8/members',
                      org: '/api/v2/orgs/INFLUX_ORG_ID',
                      owners: '/api/v2/buckets/37407e232b3911d8/owners',
                      self: '/api/v2/buckets/37407e232b3911d8',
                      write: '/api/v2/write?org=INFLUX_ORG_ID&bucket=37407e232b3911d8',
                    },
                    labels: [],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidJSONStringValue: {
                  summary: 'Invalid JSON',
                  description:
                    'If the request body contains invalid JSON, InfluxDB returns `invalid`\nwith detail about the problem.\n',
                  value: {
                    code: 'invalid',
                    message: "invalid json: invalid character '\\'' looking for beginning of value",
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidRetention: {
                  summary:
                    'The retention policy provided exceeds the max retention for the\norganization.\n',
                  value: {
                    code: 'forbidden',
                    message: 'provided retention exceeds orgs maximum retention duration',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found.\nBucket not found.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: "The requested bucket wasn't found.\n",
                  value: { code: 'not found', message: 'bucket not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchBucketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/labels',
    describeRoute({
      operationId: 'GetBucketsIDLabels',
      tags: ['Buckets'],
      summary: 'List all labels for a bucket',
      description:
        'Lists all labels for a bucket.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering InfluxDB\nresources.\nLabels are also capable of grouping across different resources--for example,\nyou can apply a label named `air_sensor` to a bucket and a task to quickly\norganize resources.\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/cloud/visualize-data/labels/)\n',
      responses: {
        '200': {
          description:
            'Success.\nThe response body contains a list of all labels for the bucket.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelsResponseSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: { self: '/api/v2/labels' },
                    labels: [
                      {
                        id: '09cbd068e7ebb000',
                        orgID: 'INFLUX_ORG_ID',
                        name: 'production_buckets',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/labels',
    describeRoute({
      operationId: 'PostBucketsIDLabels',
      tags: ['Buckets'],
      summary: 'Add a label to a bucket',
      description:
        "Adds a label to a bucket and returns the new label information.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering across one or\nmore kinds of **resources**--for example, you can apply a label named\n`air_sensor` to a bucket and a task to quickly organize resources.\n\n#### Limitations\n\n- Before adding a label to a bucket, you must create the label if you\n  haven't already. To create a label with the InfluxDB API, send a `POST`\n  request to the [`/api/v2/labels` endpoint](#operation/PostLabels)).\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/cloud/visualize-data/labels/)\n",
      responses: {
        '201': {
          description: 'Success.\nThe response body contains the label information.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: { self: '/api/v2/labels' },
                    label: {
                      id: '09cbd068e7ebb000',
                      orgID: 'INFLUX_ORG_ID',
                      name: 'production_buckets',
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '422': {
          description: 'Unprocessable entity.\nLabel already exists on the resource.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                conflictingResource: {
                  summary: 'Label already exists on the resource.\n',
                  value: {
                    code: 'conflict',
                    message: 'Cannot add label, label already exists on resource',
                  },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteBucketsIDLabelsID',
      tags: ['Buckets'],
      summary: 'Delete a label from a bucket',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Bucket not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String, labelID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/members',
    describeRoute({
      operationId: 'GetBucketsIDMembers',
      tags: ['Buckets'],
      summary: 'List all users with member privileges for a bucket',
      description:
        'Lists all users for a bucket.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users in\nan organization with access to the specified resource.\n\nUse this endpoint to retrieve all users with access to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n',
      responses: {
        '200': {
          description: 'Success.\nThe response body contains a list of all users for the bucket.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMembersSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: { self: '/api/v2/buckets/37407e232b3911d8/members' },
                    users: [
                      {
                        role: 'member',
                        links: { self: '/api/v2/users/791df274afd48a83' },
                        id: '791df274afd48a83',
                        name: 'example_user_1',
                        status: 'active',
                      },
                      {
                        role: 'owner',
                        links: { self: '/api/v2/users/09cfb87051cbe000' },
                        id: '09cfb87051cbe000',
                        name: 'example_user_2',
                        status: 'active',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/members',
    describeRoute({
      operationId: 'PostBucketsIDMembers',
      tags: ['Buckets'],
      summary: 'Add a member to a bucket',
      description:
        'Add a user to a bucket and return the new user information.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users in\nan organization.\n\nUse this endpoint to give a user member privileges to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n',
      responses: {
        '201': {
          description: 'Success.\nThe response body contains the user information.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMemberSchema)),
              examples: {
                successResponse: {
                  value: {
                    role: 'member',
                    links: { self: '/api/v2/users/09cfb87051cbe000' },
                    id: '09cfb87051cbe000',
                    name: 'example_user_1',
                    status: 'active',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/members/:userID',
    describeRoute({
      operationId: 'DeleteBucketsIDMembersID',
      tags: ['Buckets'],
      summary: 'Remove a member from a bucket',
      description:
        "Removes a member from a bucket.\n\nUse this endpoint to remove a user's member privileges from a bucket. This\nremoves the user's `read` and `write` permissions for the bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      responses: {
        '204': { description: 'Success.\nThe user is no longer a member of the bucket.\n' },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, bucketID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/owners',
    describeRoute({
      operationId: 'GetBucketsIDOwners',
      tags: ['Buckets'],
      summary: 'List all owners of a bucket',
      description:
        "Lists all [owners](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner)\nof a bucket.\n\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
      responses: {
        '200': {
          description:
            'Success.\nThe response body contains a list of all owners for the bucket.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnersSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: { self: '/api/v2/buckets/BUCKET_ID/owners' },
                    users: [
                      {
                        role: 'owner',
                        links: { self: '/api/v2/users/d88d182d91b0950f' },
                        id: 'd88d182d91b0950f',
                        name: 'example-owner',
                        status: 'active',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/owners',
    describeRoute({
      operationId: 'PostBucketsIDOwners',
      tags: ['Buckets'],
      summary: 'Add an owner to a bucket',
      description:
        "Adds an owner to a bucket and returns the [owners](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner)\nwith role and user detail.\n\nUse this endpoint to create a _resource owner_ for the bucket.\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add\n  an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
      responses: {
        '201': {
          description:
            'Created.\nThe bucket `owner` role is assigned to the user.\nThe response body contains the resource owner with\nrole and user detail.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnerSchema)),
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/owners/:userID',
    describeRoute({
      operationId: 'DeleteBucketsIDOwnersID',
      tags: ['Buckets'],
      summary: 'Remove an owner from a bucket',
      description:
        "Removes an owner from a bucket.\n\nUse this endpoint to remove a user's `owner` role for a bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an owner\nfrom.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
      responses: {
        '204': { description: 'Success.\nThe user is no longer an owner of the bucket.\n' },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, bucketID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements',
    describeRoute({
      summary: 'List measurement schemas of a bucket',
      description:
        'Lists _explicit_\n[schemas](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema)\n(`"schemaType": "explicit"`) for a bucket.\n\n_Explicit_ schemas are used to enforce column names, tags, fields, and data\ntypes for your data.\n\nBy default, buckets have an _implicit_ schema-type (`"schemaType": "implicit"`)\nthat conforms to your data.\n\n#### Related guides\n\n- [Using bucket schemas](https://www.influxdata.com/blog/new-bucket-schema-option-protect-from-unwanted-schema-changes/)\n',
      operationId: 'getMeasurementSchemas',
      tags: ['Bucket Schemas'],
      responses: {
        '200': {
          description: 'A list of measurement schemas returning summary information.',
          headers: {
            ETag: {
              description: 'The current version of the bucket schema',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MeasurementSchemaListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidSchemaType: {
                  summary: 'Invalid schema type.',
                  value: { code: 'invalid', message: 'bucket schemaType must be explicit' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/schema/measurements',
    describeRoute({
      summary: 'Create a measurement schema for a bucket',
      description:
        'Creates an _explict_ measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema)\nfor a bucket.\n\n_Explicit_ schemas are used to enforce column names, tags, fields, and data\ntypes for your data.\n\nBy default, buckets have an _implicit_ schema-type (`"schemaType": "implicit"`)\nthat conforms to your data.\n\nUse this endpoint to create schemas that prevent non-conforming write requests.\n\n#### Limitations\n\n- Buckets must be created with the "explict" `schemaType` in order to use\nschemas.\n\n#### Related guides\n\n- [Manage bucket schemas](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/bucket-schema/).\n- [Create a bucket with an explicit schema](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/create-bucket/#create-a-bucket-with-an-explicit-schema)\n',
      operationId: 'createMeasurementSchema',
      tags: ['Bucket Schemas'],
      responses: {
        '201': {
          description: 'The current version of the measurement schema.',
          headers: {
            ETag: {
              description: 'The current version of the measurement schema',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MeasurementSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': {
              examples: {
                badNameExample: {
                  summary: 'Invalid name',
                  description:
                    'The error returned when the name is invalid, such as too few or too many characters or the name contains non-printable ASCII or is not valid UTF-8.',
                  value: { code: 'invalid', message: 'name is invalid' },
                },
                missingColumnsExample: {
                  summary: 'Missing columns',
                  description:
                    'The error returned when the request body is missing the columns property.',
                  value: { code: 'invalid', message: 'columns is required' },
                },
                missingTimestampExample: {
                  summary: 'Missing timestamp',
                  description:
                    'The error returned when the request body is missing a timestamp type column.',
                  value: { code: 'invalid', message: 'Timestamp column is required' },
                },
                duplicateColumnNamesExample: {
                  summary: 'Duplicate column names',
                  description:
                    'The error returned when the request body contains duplicate column names.',
                  value: { code: 'invalid', message: 'Duplicate column names' },
                },
                missingFieldExample: {
                  summary: 'Missing field',
                  description:
                    'The error returned when the request body is missing at least one field type column.',
                  value: { code: 'invalid', message: 'At least one field column is required' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MeasurementSchemaCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    describeRoute({
      summary: 'Retrieve a measurement schema',
      description:
        'Retrieves an explicit measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema).\n',
      operationId: 'getMeasurementSchema',
      tags: ['Bucket Schemas'],
      responses: {
        '200': {
          description: 'Schema definition for a single measurement',
          headers: {
            ETag: {
              description: 'The current version of the measurement schema',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MeasurementSchemaSchema)),
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucketID: Schema.String, measurementID: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    describeRoute({
      summary: 'Update a measurement schema',
      description:
        "Updates a measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema).\n\nUse this endpoint to update the fields (`name`, `type`, and `dataType`) of a\nmeasurement schema.\n\n#### Limitations\n\n- You can't update the `name` of a measurement.\n\n#### Related guides\n\n- [Manage bucket schemas](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/bucket-schema/).\n- [Using bucket schemas](https://www.influxdata.com/blog/new-bucket-schema-option-protect-from-unwanted-schema-changes/).\n",
      operationId: 'updateMeasurementSchema',
      tags: ['Bucket Schemas'],
      responses: {
        '200': {
          description: 'Success.\nThe response body contains the measurement schema.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MeasurementSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': {
              examples: {
                missingColumnsExample: {
                  summary: 'Deleted columns',
                  description:
                    'The error returned when the request body does not contain all the columns from the source.',
                  value: { code: 'invalid', message: 'Unable to delete columns from schema' },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucketID: Schema.String, measurementID: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MeasurementSchemaUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
