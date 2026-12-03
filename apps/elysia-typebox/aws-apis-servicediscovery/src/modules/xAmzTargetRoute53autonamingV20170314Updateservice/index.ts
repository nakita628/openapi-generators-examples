import { Elysia } from 'elysia'
import {
  DnsConfigChangeSchema,
  DnsRecordSchema,
  DnsRecordListSchema,
  DuplicateRequestSchema,
  FailureThresholdSchema,
  HealthCheckConfigSchema,
  HealthCheckTypeSchema,
  InvalidInputSchema,
  OperationIdSchema,
  RecordTTLSchema,
  RecordTypeSchema,
  ResourceDescriptionSchema,
  ResourceIdSchema,
  ResourcePathSchema,
  ServiceChangeSchema,
  ServiceNotFoundSchema,
  UpdateServiceRequestSchema,
  UpdateServiceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314UpdateserviceModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Updateservice = new Elysia()
  .model({
    DnsConfigChange: DnsConfigChangeSchema,
    DnsRecord: DnsRecordSchema,
    DnsRecordList: DnsRecordListSchema,
    DuplicateRequest: DuplicateRequestSchema,
    FailureThreshold: FailureThresholdSchema,
    HealthCheckConfig: HealthCheckConfigSchema,
    HealthCheckType: HealthCheckTypeSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    RecordTTL: RecordTTLSchema,
    RecordType: RecordTypeSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceId: ResourceIdSchema,
    ResourcePath: ResourcePathSchema,
    ServiceChange: ServiceChangeSchema,
    ServiceNotFound: ServiceNotFoundSchema,
    UpdateServiceRequest: UpdateServiceRequestSchema,
    UpdateServiceResponse: UpdateServiceResponseSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314UpdateserviceModel.UpdateServiceHeaders,
    body: 'UpdateServiceRequest',
    response: {
      200: 'UpdateServiceResponse',
      480: 'DuplicateRequest',
      481: 'InvalidInput',
      482: 'ServiceNotFound',
    },
    detail: {
      tags: [],
      description:
        "<p>Submits a request to perform the following operations:</p> <ul> <li> <p>Update the TTL setting for existing <code>DnsRecords</code> configurations</p> </li> <li> <p>Add, update, or delete <code>HealthCheckConfig</code> for a specified service</p> <note> <p>You can't add, update, or delete a <code>HealthCheckCustomConfig</code> configuration.</p> </note> </li> </ul> <p>For public and private DNS namespaces, note the following:</p> <ul> <li> <p>If you omit any existing <code>DnsRecords</code> or <code>HealthCheckConfig</code> configurations from an <code>UpdateService</code> request, the configurations are deleted from the service.</p> </li> <li> <p>If you omit an existing <code>HealthCheckCustomConfig</code> configuration from an <code>UpdateService</code> request, the configuration isn't deleted from the service.</p> </li> </ul> <p>When you update settings for a service, Cloud Map also updates the corresponding settings in all the records and health checks that were created by using the specified service.</p>",
      operationId: 'UpdateService',
    },
  })
