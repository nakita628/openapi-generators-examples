import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  BucketSchema,
  BucketsSchema,
  ColumnDataTypeSchema,
  ColumnSemanticTypeSchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  MeasurementSchemaSchema,
  MeasurementSchemaColumnSchema,
  MeasurementSchemaCreateRequestSchema,
  MeasurementSchemaListSchema,
  MeasurementSchemaUpdateRequestSchema,
  PatchBucketRequestSchema,
  PatchRetentionRuleSchema,
  PatchRetentionRulesSchema,
  PostBucketRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RetentionRuleSchema,
  RetentionRulesSchema,
  SchemaTypeSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { BucketsModel } from './model'

export const buckets = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Bucket: BucketSchema,
    Buckets: BucketsSchema,
    ColumnDataType: ColumnDataTypeSchema,
    ColumnSemanticType: ColumnSemanticTypeSchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    MeasurementSchema: MeasurementSchemaSchema,
    MeasurementSchemaColumn: MeasurementSchemaColumnSchema,
    MeasurementSchemaCreateRequest: MeasurementSchemaCreateRequestSchema,
    MeasurementSchemaList: MeasurementSchemaListSchema,
    MeasurementSchemaUpdateRequest: MeasurementSchemaUpdateRequestSchema,
    PatchBucketRequest: PatchBucketRequestSchema,
    PatchRetentionRule: PatchRetentionRuleSchema,
    PatchRetentionRules: PatchRetentionRulesSchema,
    PostBucketRequest: PostBucketRequestSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    RetentionRule: RetentionRuleSchema,
    RetentionRules: RetentionRulesSchema,
    SchemaType: SchemaTypeSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/buckets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BucketsModel.GetBucketsQuery,
    headers: BucketsModel.GetBucketsHeaders,
    response: {
      200: 'Buckets',
      401: BucketsModel.GetBucketsResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'List buckets',
      description:
        'Lists [buckets](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#bucket).\n\nInfluxDB retrieves buckets owned by the\n[organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nassociated with the authorization\n([API token](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token)).\nTo limit which buckets are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all buckets up to the\ndefault `limit`.\n\n#### InfluxDB OSS\n\n- If you use an _[operator token](https://docs.influxdata.com/influxdb/cloud/security/tokens/#operator-token)_\n  to authenticate your request, InfluxDB retrieves resources for _all\n  organizations_ in the instance.\n  To retrieve resources for only a specific organization, use the\n  `org` parameter or the `orgID` parameter to specify the organization.\n\n#### Required permissions\n\n| Action                    | Permission required |\n|:--------------------------|:--------------------|\n| Retrieve _user buckets_   | `read-buckets`      |\n| Retrieve [_system buckets_](https://docs.influxdata.com/influxdb/cloud/reference/internals/system-buckets/) | `read-orgs`         |\n\n#### Related Guides\n\n- [Manage buckets](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/)\n',
      operationId: 'GetBuckets',
    },
  })
  .post('/buckets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BucketsModel.PostBucketsHeaders,
    body: 'PostBucketRequest',
    response: {
      201: 'Bucket',
      400: 'Error',
      401: BucketsModel.PostBucketsResponse401,
      403: 'Error',
      422: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Create a bucket',
      description:
        'Creates a [bucket](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#bucket)\nand returns the bucket resource.\nThe default data\n[retention period](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#retention-period)\nis 30 days.\n\n#### InfluxDB OSS\n\n- A single InfluxDB OSS instance supports active writes or queries for\napproximately 20 buckets across all organizations at a given time.\nReading or writing to more than 20 buckets at a time can adversely affect\nperformance.\n\n#### Limitations\n\n- InfluxDB Cloud Free Plan allows users to create up to two buckets.\nExceeding the bucket quota will result in an HTTP `403` status code.\nFor additional information regarding InfluxDB Cloud offerings, see\n[InfluxDB Cloud Pricing](https://www.influxdata.com/influxdb-cloud-pricing/).\n\n#### Related Guides\n\n- [Create a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/create-bucket/)\n- [Create bucket CLI reference](https://docs.influxdata.com/influxdb/cloud/reference/cli/influx/bucket/create)\n',
      operationId: 'PostBuckets',
    },
  })
  .get('/buckets/:bucketID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDParams,
    headers: BucketsModel.GetBucketsIDHeaders,
    response: {
      200: 'Bucket',
      401: BucketsModel.GetBucketsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Retrieve a bucket',
      description:
        'Retrieves a bucket.\n\nUse this endpoint to retrieve information for a specific bucket.\n',
      operationId: 'GetBucketsID',
    },
  })
  .delete('/buckets/:bucketID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDParams,
    headers: BucketsModel.DeleteBucketsIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: BucketsModel.DeleteBucketsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Delete a bucket',
      description:
        'Deletes a bucket and all associated records.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one bucket can be deleted per request.\n\n#### Related Guides\n\n- [Delete a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/delete-bucket/#delete-a-bucket-in-the-influxdb-ui)\n',
      operationId: 'DeleteBucketsID',
    },
  })
  .patch('/buckets/:bucketID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PatchBucketsIDParams,
    headers: BucketsModel.PatchBucketsIDHeaders,
    body: 'PatchBucketRequest',
    response: {
      200: 'Bucket',
      400: 'Error',
      401: BucketsModel.PatchBucketsIDResponse401,
      403: 'Error',
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Update a bucket',
      description:
        "Updates a bucket.\n\nUse this endpoint to update properties\n(`name`, `description`, and `retentionRules`) of a bucket.\n\n#### InfluxDB Cloud\n\n- Requires the `retentionRules` property in the request body. If you don't\nprovide `retentionRules`, InfluxDB responds with an HTTP `403` status code.\n\n#### InfluxDB OSS\n\n- Doesn't require `retentionRules`.\n\n#### Related Guides\n\n- [Update a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/update-bucket/)\n",
      operationId: 'PatchBucketsID',
    },
  })
  .get('/buckets/:bucketID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDLabelsParams,
    headers: BucketsModel.GetBucketsIDLabelsHeaders,
    response: {
      200: 'LabelsResponse',
      400: 'Error',
      401: BucketsModel.GetBucketsIDLabelsResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'List all labels for a bucket',
      description:
        'Lists all labels for a bucket.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering InfluxDB\nresources.\nLabels are also capable of grouping across different resources--for example,\nyou can apply a label named `air_sensor` to a bucket and a task to quickly\norganize resources.\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/cloud/visualize-data/labels/)\n',
      operationId: 'GetBucketsIDLabels',
    },
  })
  .post('/buckets/:bucketID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PostBucketsIDLabelsParams,
    headers: BucketsModel.PostBucketsIDLabelsHeaders,
    body: 'LabelMapping',
    response: {
      201: 'LabelResponse',
      400: 'Error',
      401: BucketsModel.PostBucketsIDLabelsResponse401,
      404: 'Error',
      422: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Add a label to a bucket',
      description:
        "Adds a label to a bucket and returns the new label information.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering across one or\nmore kinds of **resources**--for example, you can apply a label named\n`air_sensor` to a bucket and a task to quickly organize resources.\n\n#### Limitations\n\n- Before adding a label to a bucket, you must create the label if you\n  haven't already. To create a label with the InfluxDB API, send a `POST`\n  request to the [`/api/v2/labels` endpoint](#operation/PostLabels)).\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/cloud/visualize-data/labels/)\n",
      operationId: 'PostBucketsIDLabels',
    },
  })
  .delete('/buckets/:bucketID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDLabelsIDParams,
    headers: BucketsModel.DeleteBucketsIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Buckets'],
      summary: 'Delete a label from a bucket',
      operationId: 'DeleteBucketsIDLabelsID',
    },
  })
  .get('/buckets/:bucketID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDMembersParams,
    headers: BucketsModel.GetBucketsIDMembersHeaders,
    response: {
      200: 'ResourceMembers',
      400: 'Error',
      401: BucketsModel.GetBucketsIDMembersResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'List all users with member privileges for a bucket',
      description:
        'Lists all users for a bucket.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users in\nan organization with access to the specified resource.\n\nUse this endpoint to retrieve all users with access to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n',
      operationId: 'GetBucketsIDMembers',
    },
  })
  .post('/buckets/:bucketID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PostBucketsIDMembersParams,
    headers: BucketsModel.PostBucketsIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: {
      201: 'ResourceMember',
      400: 'Error',
      401: BucketsModel.PostBucketsIDMembersResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Add a member to a bucket',
      description:
        'Add a user to a bucket and return the new user information.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users in\nan organization.\n\nUse this endpoint to give a user member privileges to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n',
      operationId: 'PostBucketsIDMembers',
    },
  })
  .delete('/buckets/:bucketID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDMembersIDParams,
    headers: BucketsModel.DeleteBucketsIDMembersIDHeaders,
    response: {
      204: t.Void(),
      401: BucketsModel.DeleteBucketsIDMembersIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Remove a member from a bucket',
      description:
        "Removes a member from a bucket.\n\nUse this endpoint to remove a user's member privileges from a bucket. This\nremoves the user's `read` and `write` permissions for the bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      operationId: 'DeleteBucketsIDMembersID',
    },
  })
  .get('/buckets/:bucketID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.GetBucketsIDOwnersParams,
    headers: BucketsModel.GetBucketsIDOwnersHeaders,
    response: {
      200: 'ResourceOwners',
      400: 'Error',
      401: BucketsModel.GetBucketsIDOwnersResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'List all owners of a bucket',
      description:
        "Lists all [owners](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner)\nof a bucket.\n\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
      operationId: 'GetBucketsIDOwners',
    },
  })
  .post('/buckets/:bucketID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.PostBucketsIDOwnersParams,
    headers: BucketsModel.PostBucketsIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: {
      201: 'ResourceOwner',
      400: 'Error',
      401: BucketsModel.PostBucketsIDOwnersResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Add an owner to a bucket',
      description:
        "Adds an owner to a bucket and returns the [owners](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner)\nwith role and user detail.\n\nUse this endpoint to create a _resource owner_ for the bucket.\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add\n  an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
      operationId: 'PostBucketsIDOwners',
    },
  })
  .delete('/buckets/:bucketID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.DeleteBucketsIDOwnersIDParams,
    headers: BucketsModel.DeleteBucketsIDOwnersIDHeaders,
    response: {
      204: t.Void(),
      401: BucketsModel.DeleteBucketsIDOwnersIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Buckets'],
      summary: 'Remove an owner from a bucket',
      description:
        "Removes an owner from a bucket.\n\nUse this endpoint to remove a user's `owner` role for a bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an owner\nfrom.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
      operationId: 'DeleteBucketsIDOwnersID',
    },
  })
  .get('/buckets/:bucketID/schema/measurements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.getMeasurementSchemasParams,
    query: BucketsModel.getMeasurementSchemasQuery,
    response: {
      200: 'MeasurementSchemaList',
      400: 'Error',
      401: BucketsModel.getMeasurementSchemasResponse401,
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Bucket Schemas'],
      summary: 'List measurement schemas of a bucket',
      description:
        'Lists _explicit_\n[schemas](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema)\n(`"schemaType": "explicit"`) for a bucket.\n\n_Explicit_ schemas are used to enforce column names, tags, fields, and data\ntypes for your data.\n\nBy default, buckets have an _implicit_ schema-type (`"schemaType": "implicit"`)\nthat conforms to your data.\n\n#### Related guides\n\n- [Using bucket schemas](https://www.influxdata.com/blog/new-bucket-schema-option-protect-from-unwanted-schema-changes/)\n',
      operationId: 'getMeasurementSchemas',
    },
  })
  .post('/buckets/:bucketID/schema/measurements', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.createMeasurementSchemaParams,
    query: BucketsModel.createMeasurementSchemaQuery,
    body: 'MeasurementSchemaCreateRequest',
    response: {
      201: 'MeasurementSchema',
      400: 'Error',
      401: BucketsModel.createMeasurementSchemaResponse401,
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Bucket Schemas'],
      summary: 'Create a measurement schema for a bucket',
      description:
        'Creates an _explict_ measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema)\nfor a bucket.\n\n_Explicit_ schemas are used to enforce column names, tags, fields, and data\ntypes for your data.\n\nBy default, buckets have an _implicit_ schema-type (`"schemaType": "implicit"`)\nthat conforms to your data.\n\nUse this endpoint to create schemas that prevent non-conforming write requests.\n\n#### Limitations\n\n- Buckets must be created with the "explict" `schemaType` in order to use\nschemas.\n\n#### Related guides\n\n- [Manage bucket schemas](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/bucket-schema/).\n- [Create a bucket with an explicit schema](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/create-bucket/#create-a-bucket-with-an-explicit-schema)\n',
      operationId: 'createMeasurementSchema',
    },
  })
  .get('/buckets/:bucketID/schema/measurements/:measurementID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.getMeasurementSchemaParams,
    query: BucketsModel.getMeasurementSchemaQuery,
    response: {
      200: 'MeasurementSchema',
      401: BucketsModel.getMeasurementSchemaResponse401,
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Bucket Schemas'],
      summary: 'Retrieve a measurement schema',
      description:
        'Retrieves an explicit measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema).\n',
      operationId: 'getMeasurementSchema',
    },
  })
  .patch('/buckets/:bucketID/schema/measurements/:measurementID', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BucketsModel.updateMeasurementSchemaParams,
    query: BucketsModel.updateMeasurementSchemaQuery,
    body: 'MeasurementSchemaUpdateRequest',
    response: {
      200: 'MeasurementSchema',
      400: 'Error',
      401: BucketsModel.updateMeasurementSchemaResponse401,
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Bucket Schemas'],
      summary: 'Update a measurement schema',
      description:
        "Updates a measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema).\n\nUse this endpoint to update the fields (`name`, `type`, and `dataType`) of a\nmeasurement schema.\n\n#### Limitations\n\n- You can't update the `name` of a measurement.\n\n#### Related guides\n\n- [Manage bucket schemas](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/bucket-schema/).\n- [Using bucket schemas](https://www.influxdata.com/blog/new-bucket-schema-option-protect-from-unwanted-schema-changes/).\n",
      operationId: 'updateMeasurementSchema',
    },
  })
