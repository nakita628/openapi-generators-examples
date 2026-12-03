import { Elysia } from 'elysia'
import {
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListSecurityProfilesForTargetResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SecurityProfileArnSchema,
  SecurityProfileIdentifierSchema,
  SecurityProfileNameSchema,
  SecurityProfileTargetSchema,
  SecurityProfileTargetArnSchema,
  SecurityProfileTargetMappingSchema,
  SecurityProfileTargetMappingsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { SecurityProfilesForTargetSecurityprofiletargetarnModel } from './model'

export const securityProfilesForTargetSecurityprofiletargetarn = new Elysia()
  .model({
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListSecurityProfilesForTargetResponse: ListSecurityProfilesForTargetResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityProfileArn: SecurityProfileArnSchema,
    SecurityProfileIdentifier: SecurityProfileIdentifierSchema,
    SecurityProfileName: SecurityProfileNameSchema,
    SecurityProfileTarget: SecurityProfileTargetSchema,
    SecurityProfileTargetArn: SecurityProfileTargetArnSchema,
    SecurityProfileTargetMapping: SecurityProfileTargetMappingSchema,
    SecurityProfileTargetMappings: SecurityProfileTargetMappingsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/security-profiles-for-target#securityProfileTargetArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      SecurityProfilesForTargetSecurityprofiletargetarnModel.ListSecurityProfilesForTargetQuery,
    headers:
      SecurityProfilesForTargetSecurityprofiletargetarnModel.ListSecurityProfilesForTargetHeaders,
    response: {
      200: 'ListSecurityProfilesForTargetResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the Device Defender security profiles attached to a target (thing group).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSecurityProfilesForTarget</a> action.</p>',
      operationId: 'ListSecurityProfilesForTarget',
    },
  })
