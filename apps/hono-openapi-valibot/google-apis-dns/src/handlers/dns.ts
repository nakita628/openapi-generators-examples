import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ChangeSchema,
  ChangesListResponseSchema,
  DnsKeySchema,
  DnsKeysListResponseSchema,
  GoogleIamV1GetIamPolicyRequestSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1SetIamPolicyRequestSchema,
  GoogleIamV1TestIamPermissionsRequestSchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  ManagedZoneSchema,
  ManagedZoneOperationsListResponseSchema,
  ManagedZonesListResponseSchema,
  OperationSchema,
  PoliciesListResponseSchema,
  PoliciesPatchResponseSchema,
  PoliciesUpdateResponseSchema,
  PolicySchema,
  ProjectSchema,
  ResourceRecordSetSchema,
  ResourceRecordSetsListResponseSchema,
  ResponsePoliciesListResponseSchema,
  ResponsePoliciesPatchResponseSchema,
  ResponsePoliciesUpdateResponseSchema,
  ResponsePolicySchema,
  ResponsePolicyRuleSchema,
  ResponsePolicyRulesListResponseSchema,
  ResponsePolicyRulesPatchResponseSchema,
  ResponsePolicyRulesUpdateResponseSchema,
} from '../components'

export const dnsHandler = new Hono()
  .get(
    '/dns/v2/projects/:project/locations/:location',
    describeRoute({
      description: 'Fetches the representation of an existing Project.',
      operationId: 'dns.projects.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones',
    describeRoute({
      description: 'Enumerates ManagedZones that have been created but not yet deleted.',
      operationId: 'dns.managedZones.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedZonesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          dnsName: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones',
    describeRoute({
      description: 'Creates a new ManagedZone.',
      operationId: 'dns.managedZones.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedZoneSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ManagedZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    describeRoute({
      description: 'Fetches the representation of an existing ManagedZone.',
      operationId: 'dns.managedZones.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ManagedZoneSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    describeRoute({
      description: 'Updates an existing ManagedZone.',
      operationId: 'dns.managedZones.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ManagedZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    describeRoute({
      description: 'Deletes a previously created ManagedZone.',
      operationId: 'dns.managedZones.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    describeRoute({
      description: 'Applies a partial update to an existing ManagedZone.',
      operationId: 'dns.managedZones.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ManagedZoneSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes',
    describeRoute({
      description: 'Enumerates Changes to a ResourceRecordSet collection.',
      operationId: 'dns.changes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChangesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['changes'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          sortBy: v.literal('CHANGE_SEQUENCE'),
          sortOrder: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes',
    describeRoute({
      description: 'Atomically updates the ResourceRecordSet collection.',
      operationId: 'dns.changes.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChangeSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['changes'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes/:changeId',
    describeRoute({
      description: 'Fetches the representation of an existing Change.',
      operationId: 'dns.changes.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChangeSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['changes'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        changeId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/dnsKeys',
    describeRoute({
      description: 'Enumerates DnsKeys to a ResourceRecordSet collection.',
      operationId: 'dns.dnsKeys.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DnsKeysListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['dnsKeys'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          digestType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/dnsKeys/:dnsKeyId',
    describeRoute({
      description: 'Fetches the representation of an existing DnsKey.',
      operationId: 'dns.dnsKeys.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DnsKeySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['dnsKeys'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        dnsKeyId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
          digestType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/operations',
    describeRoute({
      description: 'Enumerates Operations for the given ManagedZone.',
      operationId: 'dns.managedZoneOperations.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ManagedZoneOperationsListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZoneOperations'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          sortBy: v.picklist(['START_TIME', 'ID']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/operations/:operation',
    describeRoute({
      description: 'Fetches the representation of an existing Operation.',
      operationId: 'dns.managedZoneOperations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZoneOperations'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        operation: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets',
    describeRoute({
      description: 'Enumerates ResourceRecordSets that you have created but not yet deleted.',
      operationId: 'dns.resourceRecordSets.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResourceRecordSetsListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['resourceRecordSets'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          name: v.string(),
          pageToken: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets',
    describeRoute({
      description: 'Creates a new ResourceRecordSet.',
      operationId: 'dns.resourceRecordSets.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceRecordSetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['resourceRecordSets'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), managedZone: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResourceRecordSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    describeRoute({
      description: 'Fetches the representation of an existing ResourceRecordSet.',
      operationId: 'dns.resourceRecordSets.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceRecordSetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['resourceRecordSets'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    describeRoute({
      description: 'Deletes a previously created ResourceRecordSet.',
      operationId: 'dns.resourceRecordSets.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['resourceRecordSets'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    describeRoute({
      description: 'Applies a partial update to an existing ResourceRecordSet.',
      operationId: 'dns.resourceRecordSets.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceRecordSetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['resourceRecordSets'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResourceRecordSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/policies',
    describeRoute({
      description: 'Enumerates all Policies associated with a project.',
      operationId: 'dns.policies.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PoliciesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['policies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/policies',
    describeRoute({
      description: 'Creates a new Policy.',
      operationId: 'dns.policies.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['policies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    describeRoute({
      description: 'Fetches the representation of an existing Policy.',
      operationId: 'dns.policies.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['policies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string(), policy: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    describeRoute({
      description: 'Updates an existing Policy.',
      operationId: 'dns.policies.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PoliciesUpdateResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['policies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string(), policy: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    describeRoute({
      description:
        'Deletes a previously created Policy. Fails if the policy is still being referenced by a network.',
      operationId: 'dns.policies.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['policies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string(), policy: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    describeRoute({
      description: 'Applies a partial update to an existing Policy.',
      operationId: 'dns.policies.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PoliciesPatchResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['policies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string(), policy: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies',
    describeRoute({
      description: 'Enumerates all Response Policies associated with a project.',
      operationId: 'dns.responsePolicies.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponsePoliciesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/responsePolicies',
    describeRoute({
      description: 'Creates a new Response Policy',
      operationId: 'dns.responsePolicies.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponsePolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicies'],
    }),
    validator('param', v.object({ project: v.string(), location: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResponsePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    describeRoute({
      description: 'Fetches the representation of an existing Response Policy.',
      operationId: 'dns.responsePolicies.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponsePolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicies'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    describeRoute({
      description: 'Updates an existing Response Policy.',
      operationId: 'dns.responsePolicies.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponsePoliciesUpdateResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicies'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResponsePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    describeRoute({
      description:
        'Deletes a previously created Response Policy. Fails if the response policy is non-empty or still being referenced by a network.',
      operationId: 'dns.responsePolicies.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicies'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    describeRoute({
      description: 'Applies a partial update to an existing Response Policy.',
      operationId: 'dns.responsePolicies.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponsePoliciesPatchResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicies'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResponsePolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules',
    describeRoute({
      description: 'Enumerates all Response Policy Rules associated with a project.',
      operationId: 'dns.responsePolicyRules.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponsePolicyRulesListResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicyRules'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules',
    describeRoute({
      description: 'Creates a new Response Policy Rule.',
      operationId: 'dns.responsePolicyRules.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponsePolicyRuleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicyRules'],
    }),
    validator(
      'param',
      v.object({ project: v.string(), location: v.string(), responsePolicy: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResponsePolicyRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    describeRoute({
      description: 'Fetches the representation of an existing Response Policy Rule.',
      operationId: 'dns.responsePolicyRules.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponsePolicyRuleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicyRules'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
        responsePolicyRule: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    describeRoute({
      description: 'Updates an existing Response Policy Rule.',
      operationId: 'dns.responsePolicyRules.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponsePolicyRulesUpdateResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicyRules'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
        responsePolicyRule: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResponsePolicyRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    describeRoute({
      description: 'Deletes a previously created Response Policy Rule.',
      operationId: 'dns.responsePolicyRules.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicyRules'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
        responsePolicyRule: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    describeRoute({
      description: 'Applies a partial update to an existing Response Policy Rule.',
      operationId: 'dns.responsePolicyRules.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ResponsePolicyRulesPatchResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['responsePolicyRules'],
    }),
    validator(
      'param',
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
        responsePolicyRule: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientOperationId: v.string(),
        }),
      ),
    ),
    validator('json', ResponsePolicyRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/:resource:getIamPolicy',
    describeRoute({
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      operationId: 'dns.managedZones.getIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleIamV1PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator('param', v.object({ resource: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleIamV1GetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/:resource:setIamPolicy',
    describeRoute({
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      operationId: 'dns.managedZones.setIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleIamV1PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator('param', v.object({ resource: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleIamV1SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/v2/:resource:testIamPermissions',
    describeRoute({
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this returns an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      operationId: 'dns.managedZones.testIamPermissions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleIamV1TestIamPermissionsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
      tags: ['managedZones'],
    }),
    validator('param', v.object({ resource: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
