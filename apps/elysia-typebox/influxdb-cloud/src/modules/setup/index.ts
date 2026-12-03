import { Elysia } from 'elysia'
import {
  AuthorizationSchema,
  AuthorizationUpdateRequestSchema,
  BucketSchema,
  ErrorSchema,
  IsOnboardingSchema,
  LabelSchema,
  LabelsSchema,
  LimitSchema,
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
    Limit: LimitSchema,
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
      summary: 'Retrieve setup status',
      description:
        'Check if setup is allowed. Returns `true` if no default user, organization, or bucket have been created.',
      operationId: 'GetSetup',
    },
  })
  .post('/setup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SetupModel.PostSetupHeaders,
    body: 'OnboardingRequest',
    response: { 201: 'OnboardingResponse', default: 'Error' },
    detail: {
      tags: ['Setup'],
      summary: 'Create an initial user, organization, and bucket',
      description:
        'Post an onboarding request to create an initial user, organization, and bucket.',
      operationId: 'PostSetup',
    },
  })
  .post('/setup/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OnboardingRequest',
    response: { 201: 'OnboardingResponse', default: 'Error' },
    detail: {
      tags: ['Setup'],
      summary: 'Create a new user, organization, and bucket',
      description: 'Post an onboarding request to create a new user, organization, and bucket.',
      operationId: 'PostSetupUser',
    },
  })
