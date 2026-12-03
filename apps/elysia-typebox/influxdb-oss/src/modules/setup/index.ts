import { Elysia } from 'elysia'
import {
  AuthorizationSchema,
  AuthorizationUpdateRequestSchema,
  BucketSchema,
  ErrorSchema,
  IsOnboardingSchema,
  LabelSchema,
  LabelsSchema,
  LinkSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
  OrganizationSchema,
  PermissionSchema,
  ResourceSchema,
  RetentionRuleSchema,
  RetentionRulesSchema,
  SchemaTypeSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { SetupModel } from './model'

export const setup = new Elysia()
  .model({
    Authorization: AuthorizationSchema,
    AuthorizationUpdateRequest: AuthorizationUpdateRequestSchema,
    Bucket: BucketSchema,
    Error: ErrorSchema,
    IsOnboarding: IsOnboardingSchema,
    Label: LabelSchema,
    Labels: LabelsSchema,
    Link: LinkSchema,
    OnboardingRequest: OnboardingRequestSchema,
    OnboardingResponse: OnboardingResponseSchema,
    Organization: OrganizationSchema,
    Permission: PermissionSchema,
    Resource: ResourceSchema,
    RetentionRule: RetentionRuleSchema,
    RetentionRules: RetentionRulesSchema,
    SchemaType: SchemaTypeSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/setup', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SetupModel.GetSetupHeaders,
    response: { 200: 'IsOnboarding' },
    detail: {
      tags: ['Setup'],
      summary: 'Check if database has default user, org, bucket',
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      operationId: 'GetSetup',
    },
  })
  .post('/setup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SetupModel.PostSetupHeaders,
    body: 'OnboardingRequest',
    response: { 201: 'OnboardingResponse', default: 'Error' },
    detail: {
      tags: ['Setup'],
      summary: 'Set up initial user, org and bucket',
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      operationId: 'PostSetup',
    },
  })
