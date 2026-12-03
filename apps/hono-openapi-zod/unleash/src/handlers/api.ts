import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddonCreateUpdateSchemaSchema,
  AddonSchemaSchema,
  AddonsSchemaSchema,
  AdminCountSchemaSchema,
  AdminSegmentSchemaSchema,
  AdvancedPlaygroundRequestSchemaSchema,
  AdvancedPlaygroundResponseSchemaSchema,
  ApiTokenSchemaSchema,
  ApiTokensSchemaSchema,
  ApplicationEnvironmentInstancesSchemaSchema,
  ApplicationOverviewSchemaSchema,
  ApplicationSchemaSchema,
  ApplicationsSchemaSchema,
  BatchFeaturesSchemaSchema,
  BatchStaleSchemaSchema,
  BulkMetricsSchemaSchema,
  BulkToggleFeaturesSchemaSchema,
  ClientApplicationSchemaSchema,
  ClientFeatureSchemaSchema,
  ClientFeaturesSchemaSchema,
  ClientMetricsSchemaSchema,
  CloneFeatureSchemaSchema,
  ConstraintSchemaSchema,
  ContextFieldSchemaSchema,
  ContextFieldStrategiesSchemaSchema,
  ContextFieldsSchemaSchema,
  CreateApiTokenSchemaSchema,
  CreateApplicationSchemaSchema,
  CreateContextFieldSchemaSchema,
  CreateDependentFeatureSchemaSchema,
  CreateFeatureSchemaSchema,
  CreateFeatureStrategySchemaSchema,
  CreatePatSchemaSchema,
  CreateProjectApiTokenSchemaSchema,
  CreateStrategySchemaSchema,
  CreateTagSchemaSchema,
  CreateUserResponseSchemaSchema,
  CreateUserSchemaSchema,
  DependenciesExistSchemaSchema,
  EnvironmentSchemaSchema,
  EnvironmentsProjectSchemaSchema,
  EnvironmentsSchemaSchema,
  EventCreatorsSchemaSchema,
  EventSearchResponseSchemaSchema,
  EventsSchemaSchema,
  ExportQuerySchemaSchema,
  ExportResultSchemaSchema,
  FeatureEnvironmentSchemaSchema,
  FeatureEventsSchemaSchema,
  FeatureLifecycleCompletedSchemaSchema,
  FeatureLifecycleCountSchemaSchema,
  FeatureLifecycleSchemaSchema,
  FeatureMetricsSchemaSchema,
  FeatureSchemaSchema,
  FeatureStrategySchemaSchema,
  FeatureTypeSchemaSchema,
  FeatureTypesSchemaSchema,
  FeatureUsageSchemaSchema,
  FeatureVariantsSchemaSchema,
  FeedbackCreateSchemaSchema,
  FeedbackResponseSchemaSchema,
  FeedbackUpdateSchemaSchema,
  FlagCreatorsSchemaSchema,
  FrontendApiClientSchemaSchema,
  FrontendApiFeaturesPostSchemaSchema,
  FrontendApiFeaturesSchemaSchema,
  HealthReportSchemaSchema,
  IdSchemaSchema,
  IdsSchemaSchema,
  ImportTogglesSchemaSchema,
  ImportTogglesValidateSchemaSchema,
  InactiveUsersSchemaSchema,
  InstanceAdminStatsSchemaSchema,
  IntegrationEventsSchemaSchema,
  LegalValueSchemaSchema,
  LinkSchemaSchema,
  MaintenanceSchemaSchema,
  MeSchemaSchema,
  NameSchemaSchema,
  OutdatedSdksSchemaSchema,
  ParentFeatureOptionsSchemaSchema,
  ParentVariantOptionsSchemaSchema,
  PasswordSchemaSchema,
  PatSchemaSchema,
  PatchesSchemaSchema,
  PatsSchemaSchema,
  PersonalDashboardProjectDetailsSchemaSchema,
  PersonalDashboardSchemaSchema,
  PlaygroundFeatureRequestSchemaSchema,
  PlaygroundFeatureResponseSchemaSchema,
  PlaygroundRequestSchemaSchema,
  PlaygroundResponseSchemaSchema,
  ProfileSchemaSchema,
  ProjectApplicationsSchemaSchema,
  ProjectDoraMetricsSchemaSchema,
  ProjectEnvironmentSchemaSchema,
  ProjectFeaturesSchemaSchema,
  ProjectFlagCreatorsSchemaSchema,
  ProjectInsightsSchemaSchema,
  ProjectOverviewSchemaSchema,
  ProjectStatusSchemaSchema,
  ProjectsSchemaSchema,
  PublicSignupTokenCreateSchemaSchema,
  PublicSignupTokenSchemaSchema,
  PublicSignupTokenUpdateSchemaSchema,
  PublicSignupTokensSchemaSchema,
  PushVariantsSchemaSchema,
  RecordUiErrorSchemaSchema,
  RenameTagSchemaSchema,
  RequestsPerSecondSegmentedSchemaSchema,
  ResetPasswordSchemaSchema,
  RolesSchemaSchema,
  SearchFeaturesSchemaSchema,
  SegmentStrategiesSchemaSchema,
  SegmentsSchemaSchema,
  SetCorsSchemaSchema,
  SetStrategySortOrderSchemaSchema,
  SortOrderSchemaSchema,
  SplashResponseSchemaSchema,
  StrategiesSchemaSchema,
  StrategySchemaSchema,
  TagSchemaSchema,
  TagTypeSchemaSchema,
  TagTypesSchemaSchema,
  TagValuesUsageSchemaSchema,
  TagWithVersionSchemaSchema,
  TagsBulkAddSchemaSchema,
  TagsSchemaSchema,
  TelemetrySettingsSchemaSchema,
  ToggleMaintenanceSchemaSchema,
  UiConfigSchemaSchema,
  UnknownFlagsResponseSchemaSchema,
  UpdateApiTokenSchemaSchema,
  UpdateContextFieldSchemaSchema,
  UpdateFeatureSchemaSchema,
  UpdateFeatureStrategySchemaSchema,
  UpdateFeatureStrategySegmentsSchemaSchema,
  UpdateFeatureTypeLifetimeSchemaSchema,
  UpdateStrategySchemaSchema,
  UpdateTagTypeSchemaSchema,
  UpdateTagsSchemaSchema,
  UpdateUserSchemaSchema,
  UpsertSegmentSchemaSchema,
  UserSchemaSchema,
  UsersGroupsBaseSchemaSchema,
  UsersSchemaSchema,
  UsersSearchSchemaSchema,
  ValidateArchiveFeaturesSchemaSchema,
  ValidateFeatureSchemaSchema,
  ValidateTagTypeSchemaSchema,
  VariantsSchemaSchema,
  AdminPermissionsSchemaSchema,
  ChangeProjectSchemaSchema,
  CreateProjectSchemaSchema,
  ProjectAccessConfigurationSchemaSchema,
  ProjectAccessSchemaSchema,
  ProjectAddAccessSchemaSchema,
  ProjectCreatedSchemaSchema,
  ProjectRoleUsageSchemaSchema,
  UpdateProjectSchemaSchema,
  UpdateProjectEnterpriseSettingsSchemaSchema,
  ValidateProjectSchemaSchema,
  NotificationsSchemaSchema,
  MarkNotificationsAsReadSchemaSchema,
  EdgeLicenseStateSchemaSchema,
  LicensedUsersSchemaSchema,
  InstanceInsightsSchemaSchema,
  LifecycleTrendsSchemaSchema,
  TrafficUsageDataSegmentedCombinedSchemaSchema,
  MeteredConnectionsSchemaSchema,
  MeteredRequestsSchemaSchema,
  EdgeInstanceDataSchemaSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/projects',
    describeRoute({
      tags: ['Projects'],
      operationId: 'getProjects',
      summary: 'Get a list of all projects.',
      description: 'This endpoint returns an list of all the projects in the Unleash instance.',
      responses: {
        '200': {
          description: 'projectsSchema',
          content: { 'application/json': { schema: resolver(ProjectsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        archived: z.stringbool().exactOptional(),
        view: z.literal('core').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects',
    describeRoute({
      tags: ['Projects'],
      operationId: 'createProject',
      summary: 'Create project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nCreate a new [Unleash project](https://docs.getunleash.io/concepts/projects).',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(ProjectCreatedSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', CreateProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/validate',
    describeRoute({
      tags: ['Projects'],
      operationId: 'validateProject',
      summary: 'Validate project ID',
      description:
        "![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nValidate a project ID against Unleash's rules",
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ValidateProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId',
    describeRoute({
      tags: ['Projects'],
      operationId: 'updateProject',
      summary: 'Update project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nUpdate a project with new configuration. Any fields not provided are ignored.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', UpdateProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId',
    describeRoute({
      tags: ['Projects'],
      summary: 'Delete project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nPermanently delete the provided project. All feature flags in the project must be archived before you can delete it. This permanently deletes the project and its archived flags. It can not be undone.',
      operationId: 'deleteProject',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/settings',
    describeRoute({
      tags: ['Projects'],
      operationId: 'updateProjectEnterpriseSettings',
      summary: 'Update project enterprise settings',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nUpdate project enterprise settings with new values. Any fields not provided are ignored.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', UpdateProjectEnterpriseSettingsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/archive/:projectId',
    describeRoute({
      tags: ['Projects'],
      summary: 'Archive project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nArchive the provided project. All feature flags in the project must be archived before you can archive the project.',
      operationId: 'archiveProject',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/revive/:projectId',
    describeRoute({
      tags: ['Projects'],
      summary: 'Revive project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRevive the specified project from the archive.',
      operationId: 'reviveProject',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/access',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get users and groups in project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGet all groups, users and their roles, and available roles for the given project.',
      operationId: 'getProjectAccess',
      responses: {
        '200': {
          description: 'projectAccessSchema',
          content: { 'application/json': { schema: resolver(ProjectAccessSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/access',
    describeRoute({
      tags: ['Projects'],
      summary: 'Set users and groups to roles in the current project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets all groups, users and their roles for the given project, overriding any existing configuration.',
      operationId: 'setProjectAccess',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', ProjectAccessConfigurationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/access',
    describeRoute({
      tags: ['Projects'],
      summary: 'Configure project access',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nConfigure project access for groups and single users. The provided users and groups will be given the roles specified in the payload.',
      operationId: 'addAccessToProject',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', ProjectAddAccessSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/roles/:roleId/access',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get project-role mappings',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nFor the provided role, retrieves a list of projects that use this role. For each project it also contains information about how the role used in that project, such as how many users, groups, or service accounts that use the role.',
      operationId: 'getRoleProjectAccess',
      responses: {
        '200': {
          description: 'projectRoleUsageSchema',
          content: { 'application/json': { schema: resolver(ProjectRoleUsageSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ roleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/users/:userId/roles',
    describeRoute({
      tags: ['Projects'],
      summary: 'Sets roles for user',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets the roles a user has in the project.',
      operationId: 'setRolesForUser',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/users/:userId/roles',
    describeRoute({
      tags: ['Projects'],
      summary: 'Remove project access for a user',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRemoves project access for a user by removing all of its roles for the project.',
      operationId: 'removeUserAccess',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    describeRoute({
      tags: ['Projects'],
      summary: 'Sets roles for group',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets the roles a group has in the project.',
      operationId: 'setRolesForGroup',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    describeRoute({
      tags: ['Projects'],
      summary: 'Remove project access for a group',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRemoves project access for a group by removing all of its roles for the project.',
      operationId: 'removeGroupAccess',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    describeRoute({
      tags: ['Features'],
      operationId: 'changeProject',
      summary: 'Move feature to project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nMoves the specified feature to the new project in the request schema. Requires you to have permissions to move the feature flag in both projects. Features that are included in any active change requests can not be moved.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    validator('json', ChangeProjectSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/permissions',
    describeRoute({
      tags: ['Auth'],
      operationId: 'getPermissions',
      summary: 'Gets available permissions',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nReturns a list of available permissions',
      responses: {
        '200': {
          description: 'adminPermissionsSchema',
          content: { 'application/json': { schema: resolver(AdminPermissionsSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/rps',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getRequestsPerSecond',
      summary: 'Gets usage data',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets usage data per app/endpoint from a prometheus compatible metrics endpoint',
      responses: {
        '200': {
          description: 'requestsPerSecondSegmentedSchema',
          content: {
            'application/json': { schema: resolver(RequestsPerSecondSegmentedSchemaSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/traffic',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getTrafficDataUsageForPeriod',
      summary: 'Get aggregated traffic data for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets traffic usage data for the selected period, either aggregated by day or by month.',
      responses: {
        '200': {
          description: 'trafficUsageDataSegmentedCombinedSchema',
          content: {
            'application/json': { schema: resolver(TrafficUsageDataSegmentedCombinedSchemaSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/connection',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getConnectionsForPeriod',
      summary: '[BETA] Get aggregated metered connections for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nGets metered connections count for the selected period, either aggregated by day or by month.',
      responses: {
        '200': {
          description: 'meteredConnectionsSchema',
          content: { 'application/json': { schema: resolver(MeteredConnectionsSchemaSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/request',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getRequestsForPeriod',
      summary: '[BETA] Get aggregated metered requests for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nGets metered requests count for the selected period, either aggregated by day or by month.',
      responses: {
        '200': {
          description: 'meteredRequestsSchema',
          content: { 'application/json': { schema: resolver(MeteredRequestsSchemaSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/notifications',
    describeRoute({
      summary: 'Retrieves a list of notifications',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nA user may get relevant notifications from the projects they are a member of',
      tags: ['Notifications'],
      operationId: 'getNotifications',
      responses: {
        '200': {
          description: 'notificationsSchema',
          content: { 'application/json': { schema: resolver(NotificationsSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/notifications/read',
    describeRoute({
      summary: 'Mark notifications as read',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nAllow to select which notifications were read and saving a read date',
      tags: ['Notifications'],
      operationId: 'markNotificationsAsRead',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('json', MarkNotificationsAsReadSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights/lifecycle',
    describeRoute({
      tags: ['Admin UI'],
      operationId: 'getLifecycleTrends',
      responses: {
        '200': {
          description: 'lifecycleTrendsSchema',
          content: { 'application/json': { schema: resolver(LifecycleTrendsSchemaSchema) } },
        },
      },
      summary: 'Get lifecycle trends',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets lifecycle trends information showing feature flag progression across development, production, and cleanup stages.',
    }),
    validator(
      'query',
      z.object({
        projects: z
          .string()
          .meta({ examples: ['project1,project2,project3'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/insights',
    describeRoute({
      tags: ['Admin UI'],
      operationId: 'getInstanceInsights',
      responses: {
        '200': {
          description: 'instanceInsightsSchema',
          content: { 'application/json': { schema: resolver(InstanceInsightsSchemaSchema) } },
        },
      },
      summary: 'Get instance information',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets high level information about the usage of this Unleash instance, including user, project, and flag information.',
    }),
    validator(
      'query',
      z.object({
        from: z
          .string()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        to: z
          .string()
          .meta({ examples: ['2024-01-31'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/email-subscription/:subscription',
    describeRoute({
      tags: ['Notifications'],
      operationId: 'subscribeEmailSubscription',
      responses: {
        '202': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      summary: '[BETA] Subscribe to email subscription',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nSubscribe to email subscription e.g. monthly productivity report. By default everyone is subscribed. This API is mostly used by hosted Unleash.',
    }),
    validator('param', z.object({ subscription: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/email-subscription/:subscription',
    describeRoute({
      tags: ['Notifications'],
      operationId: 'unsubscribeEmailSubscription',
      responses: {
        '202': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      summary: '[BETA] Unsubscribe from email subscription',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUnsubscribe from email subscription e.g. monthly productivity report. This API is mostly used by hosted Unleash.',
    }),
    validator('param', z.object({ subscription: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/licensed-users',
    describeRoute({
      tags: ['Users'],
      operationId: 'getAllLicensedUsers',
      summary: 'Retrieves all licensed users data.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nFetches an array of licensed users with date and count.',
      responses: {
        '200': {
          description: 'licensedUsersSchema',
          content: { 'application/json': { schema: resolver(LicensedUsersSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/metrics/edge',
    describeRoute({
      summary: 'Register Edge observability metrics.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRegisters Edge observability metrics from downstream Edge instances to aggregate a comprehensive status view of connected Edges.',
      tags: ['Unleash Edge'],
      operationId: 'registerEdgeObservabilityMetrics',
      responses: { '202': { description: 'This response has no body.' } },
    }),
    validator('json', EdgeInstanceDataSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/edge-licensing/heartbeat',
    describeRoute({
      summary: 'Heartbeat for Enterprise Edge instances.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nReports that an Enterprise Edge instance is alive and in use. This is related to billing and usage tracking.',
      tags: ['Unleash Edge'],
      operationId: 'edgeInstanceHeartbeat',
      responses: {
        '202': {
          description: '#/components/schemas/edgeLicenseStateSchema',
          content: { 'application/json': { schema: resolver(EdgeLicenseStateSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features/validate',
    describeRoute({
      tags: ['Features'],
      operationId: 'validateFeature',
      summary: 'Validate a feature flag name.',
      description:
        'Validates a feature flag name: checks whether the name is URL-friendly and whether a feature with the given name already exists. Returns 200 if the feature name is compliant and unused.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ValidateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/features/:featureName/tags',
    describeRoute({
      summary: 'Get all tags for a feature.',
      description:
        'Retrieves all the tags for a feature name. If the feature does not exist it returns an empty list.',
      tags: ['Features'],
      operationId: 'listTags',
      responses: {
        '200': {
          description: 'tagsSchema',
          content: { 'application/json': { schema: resolver(TagsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/features/:featureName/tags',
    describeRoute({
      summary: 'Updates multiple tags for a feature.',
      description:
        'Receives a list of tags to add and a list of tags to remove that are mandatory but can be empty. All tags under addedTags are first added to the feature and then all tags under removedTags are removed from the feature.',
      tags: ['Features'],
      operationId: 'updateTags',
      responses: {
        '200': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(TagsSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ featureName: z.string() })),
    validator('json', UpdateTagsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features/:featureName/tags',
    describeRoute({
      summary: 'Adds a tag to a feature.',
      description:
        'Adds a tag to a feature if the feature and tag type exist in the system. The operation is idempotent, so adding an existing tag will result in a successful response.',
      tags: ['Features'],
      operationId: 'addTag',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(TagSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ featureName: z.string() })),
    validator('json', TagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/features/:featureName/tags/:type/:value',
    describeRoute({
      summary: 'Removes a tag from a feature.',
      description:
        'Removes a tag from a feature. If the feature exists but the tag does not, it returns a successful response.',
      tags: ['Features'],
      operationId: 'removeTag',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ featureName: z.string(), type: z.string(), value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/feature-types',
    describeRoute({
      tags: ['Feature Types'],
      operationId: 'getAllFeatureTypes',
      summary: 'Get all feature types',
      description:
        'Retrieves all feature types that exist in this Unleash instance, along with their descriptions and lifetimes.',
      responses: {
        '200': {
          description: 'featureTypesSchema',
          content: { 'application/json': { schema: resolver(FeatureTypesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/feature-types/:id/lifetime',
    describeRoute({
      tags: ['Feature Types'],
      operationId: 'updateFeatureTypeLifetime',
      summary: 'Update feature type lifetime',
      description:
        "Updates the lifetime configuration for the specified [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). The expected lifetime is an integer representing the number of days before Unleash marks a feature flag of that type as potentially stale. If set to `null` or `0`, then feature flags of that particular type will never be marked as potentially stale.\n\nWhen a feature flag type's expected lifetime is changed, this will also cause any feature flags of this type to be reevaluated for potential staleness.",
      responses: {
        '200': {
          description: 'featureTypeSchema',
          content: { 'application/json': { schema: resolver(FeatureTypeSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', UpdateFeatureTypeLifetimeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/archive/:featureName',
    describeRoute({
      tags: ['Archive'],
      description:
        'This endpoint deletes the specified feature if it is archived. If the feature is not archived, it is left unchanged.',
      summary: 'Deletes an archived feature',
      operationId: 'deleteFeature',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/archive/revive/:featureName',
    describeRoute({
      tags: ['Archive'],
      description: 'This endpoint revives the specified feature from archive.',
      summary: 'Revives a feature',
      operationId: 'reviveFeature',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/strategies',
    describeRoute({
      summary: 'Get all strategies',
      description:
        'Retrieves all strategy types ([predefined](https://docs.getunleash.io/concepts/activation-strategies "predefined strategies") and [custom strategies](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies)) that are defined on this Unleash instance.',
      tags: ['Strategies'],
      operationId: 'getAllStrategies',
      responses: {
        '200': {
          description: 'strategiesSchema',
          content: { 'application/json': { schema: resolver(StrategiesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies',
    describeRoute({
      tags: ['Strategies'],
      operationId: 'createStrategy',
      summary: 'Create a strategy',
      description: 'Creates a custom strategy type based on the supplied data.',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(StrategySchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', CreateStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/strategies/:name',
    describeRoute({
      summary: 'Get a strategy definition',
      description: 'Retrieves the definition of the strategy specified in the URL',
      tags: ['Strategies'],
      operationId: 'getStrategy',
      responses: {
        '200': {
          description: 'strategySchema',
          content: { 'application/json': { schema: resolver(StrategySchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/strategies/:name',
    describeRoute({
      tags: ['Strategies'],
      summary: 'Update a strategy type',
      description:
        'Updates the specified strategy type. Any properties not specified in the request body are left untouched.',
      operationId: 'updateStrategy',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', UpdateStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/strategies/:name',
    describeRoute({
      summary: 'Delete a strategy',
      description: 'Deletes the specified strategy definition',
      tags: ['Strategies'],
      operationId: 'removeStrategy',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/deprecate',
    describeRoute({
      tags: ['Strategies'],
      summary: 'Deprecate a strategy',
      description: 'Marks the specified strategy as deprecated.',
      operationId: 'deprecateStrategy',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ strategyName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/strategies/:strategyName/reactivate',
    describeRoute({
      tags: ['Strategies'],
      operationId: 'reactivateStrategy',
      summary: 'Reactivate a strategy',
      description:
        "Marks the specified strategy as not deprecated. If the strategy wasn't already deprecated, nothing changes.",
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ strategyName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events',
    describeRoute({
      deprecated: true,
      operationId: 'getEvents',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'eventsSchema',
          content: { 'application/json': { schema: resolver(EventsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      description:
        'Returns **the last 100** events from the Unleash instance when called without a query parameter. When called with a `project` parameter, returns **all events** for the specified project.\n\nIf the provided project does not exist, the list of events will be empty.',
      summary:
        'Get the most recent events from the Unleash instance or all events related to a project.',
    }),
    validator('query', z.object({ project: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/events/:featureName',
    describeRoute({
      deprecated: true,
      operationId: 'getEventsForToggle',
      tags: ['Events'],
      responses: {
        '200': {
          description: 'featureEventsSchema',
          content: { 'application/json': { schema: resolver(FeatureEventsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      description:
        'Returns all events related to the specified feature flag. If the feature flag does not exist, the list of events will be empty.',
      summary: 'Get all events related to a specific feature flag.',
    }),
    validator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/event-creators',
    describeRoute({
      tags: ['Events'],
      operationId: 'getEventCreators',
      summary: 'Get a list of all users that have created events',
      description: 'Returns a list of all users that have created events in the system.',
      responses: {
        '200': {
          description: 'eventCreatorsSchema',
          content: { 'application/json': { schema: resolver(EventCreatorsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/playground',
    describeRoute({
      operationId: 'getPlayground',
      tags: ['Playground'],
      responses: {
        '200': {
          description: 'playgroundResponseSchema',
          content: { 'application/json': { schema: resolver(PlaygroundResponseSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      description:
        'Deprecated. Will be removed in the next Unleash major update. Use the provided `context`, `environment`, and `projects` to evaluate toggles on this Unleash instance. Returns a list of all toggles that match the parameters and what they evaluate to. The response also contains the input parameters that were provided.',
      summary: 'Evaluate an Unleash context against a set of environments and projects.',
    }),
    validator('json', PlaygroundRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/playground/advanced',
    describeRoute({
      operationId: 'getAdvancedPlayground',
      tags: ['Playground'],
      responses: {
        '200': {
          description: 'advancedPlaygroundResponseSchema',
          content: {
            'application/json': { schema: resolver(AdvancedPlaygroundResponseSchemaSchema) },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      description:
        'Use the provided `context`, `environments`, and `projects` to evaluate toggles on this Unleash instance. You can use comma-separated values to provide multiple values to each context field. Returns a combinatorial list of all toggles that match the parameters and what they evaluate to. The response also contains the input parameters that were provided.',
      summary: 'Batch evaluate an Unleash context against a set of environments and projects.',
    }),
    validator('json', AdvancedPlaygroundRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/playground/features/:featureName',
    describeRoute({
      operationId: 'evaluateFeature',
      tags: ['Playground'],
      responses: {
        '200': {
          description: 'playgroundFeatureResponseSchema',
          content: {
            'application/json': { schema: resolver(PlaygroundFeatureResponseSchemaSchema) },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUse the provided `context` and `environment` to evaluate a single feature flag on this Unleash instance. The project is resolved from the flag name. Returns what the flag evaluates to, together with the input parameters that were provided.',
      summary:
        '[BETA] Evaluate a single feature flag against an Unleash context in an environment.',
    }),
    validator('param', z.object({ featureName: z.string() })),
    validator('json', PlaygroundFeatureRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/unknown-flags',
    describeRoute({
      operationId: 'getUnknownFlags',
      tags: ['Unknown Flags'],
      summary: 'Get unknown flags',
      description:
        'Returns a list of unknown flag reports from the last 24 hours, if any. Maximum of 1000.',
      responses: {
        '200': {
          description: 'unknownFlagsResponseSchema',
          content: { 'application/json': { schema: resolver(UnknownFlagsResponseSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications/:appName',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getApplication',
      summary: 'Get application data',
      description:
        'Returns data about the specified application (`appName`). The data contains information on the name of the application, sdkVersion (which sdk reported these metrics, typically `unleash-client-node:3.4.1` or `unleash-client-java:7.1.0`), as well as data about how to display this application in a list.',
      responses: {
        '200': {
          description: 'applicationSchema',
          content: { 'application/json': { schema: resolver(ApplicationSchemaSchema) } },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/metrics/applications/:appName',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'createApplication',
      summary: 'Create an application to connect reported metrics',
      description: 'Is used to report usage as well which sdk the application uses',
      responses: {
        '202': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appName: z.string() })),
    validator('json', CreateApplicationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/metrics/applications/:appName',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'deleteApplication',
      summary: 'Delete an application',
      description:
        "Delete the application specified in the request URL. Returns 200 OK if the application was successfully deleted or if it didn't exist. Returns 400 Bad Request if an API token is linked to the application.",
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications',
    describeRoute({
      tags: ['Metrics'],
      summary: 'Get all applications',
      description:
        'Returns all applications registered with Unleash. Applications can be created via metrics reporting or manual creation',
      operationId: 'getApplications',
      responses: {
        '200': {
          description: 'applicationsSchema',
          content: { 'application/json': { schema: resolver(ApplicationsSchemaSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['first_app'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/applications/:appName/overview',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getApplicationOverview',
      summary: 'Get application overview',
      description: 'Returns an overview of the specified application (`appName`).',
      responses: {
        '200': {
          description: 'applicationOverviewSchema',
          content: { 'application/json': { schema: resolver(ApplicationOverviewSchemaSchema) } },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/instances/:appName/environment/:environment',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getApplicationEnvironmentInstances',
      summary: 'Get application environment instances (Last 24h)',
      description:
        'Returns an overview of the instances for the given `appName` and `environment` that have received traffic in the last 24 hours.',
      responses: {
        '200': {
          description: 'applicationEnvironmentInstancesSchema',
          content: {
            'application/json': { schema: resolver(ApplicationEnvironmentInstancesSchemaSchema) },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appName: z.string(), environment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/metrics/sdks/outdated',
    describeRoute({
      tags: ['Metrics'],
      operationId: 'getOutdatedSdks',
      summary: 'Get outdated SDKs',
      description: 'Returns a list of the outdated SDKS with the applications using them.',
      responses: {
        '200': {
          description: 'outdatedSdksSchema',
          content: { 'application/json': { schema: resolver(OutdatedSdksSchemaSchema) } },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/client-metrics/features/:name/raw',
    describeRoute({
      operationId: 'getRawFeatureMetrics',
      tags: ['Metrics'],
      summary: 'Get feature metrics',
      description:
        'Get usage metrics for a specific feature for the last 48 hours, grouped by hour',
      responses: {
        '200': {
          description: 'featureMetricsSchema',
          content: { 'application/json': { schema: resolver(FeatureMetricsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/client-metrics/features/:name',
    describeRoute({
      operationId: 'getFeatureUsageSummary',
      tags: ['Metrics'],
      summary:
        'Last hour of usage and a list of applications that have reported seeing this feature flag',
      description:
        'Separate counts for yes (enabled), no (disabled), as well as how many times each variant was selected during the last hour',
      responses: {
        '200': {
          description: 'featureUsageSchema',
          content: { 'application/json': { schema: resolver(FeatureUsageSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user',
    describeRoute({
      tags: ['Users'],
      operationId: 'getMe',
      summary: 'Get your own user details',
      description:
        'Detailed information about the current user, user permissions and user feedback',
      responses: {
        '200': {
          description: 'meSchema',
          content: { 'application/json': { schema: resolver(MeSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user/profile',
    describeRoute({
      tags: ['Users'],
      operationId: 'getProfile',
      summary: 'Get your own user profile',
      description: 'Detailed information about the current user root role and project membership',
      responses: {
        '200': {
          description: 'profileSchema',
          content: { 'application/json': { schema: resolver(ProfileSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user/change-password',
    describeRoute({
      tags: ['Users'],
      operationId: 'changeMyPassword',
      summary: 'Change your own password',
      description: 'Requires specifying old password and confirming new password',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': { description: 'Old and new password do not match' },
        '401': { description: 'Old password is incorrect or user is not authenticated' },
      },
    }),
    validator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user/roles',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUserRoles',
      summary: 'Get roles for currently logged in user',
      description:
        'Gets roles assigned to currently logged in user. Both explicitly and transitively through group memberships',
      responses: {
        '200': {
          description: 'rolesSchema',
          content: { 'application/json': { schema: resolver(RolesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ projectId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user/tokens',
    describeRoute({
      tags: ['Personal access tokens'],
      operationId: 'getPats',
      summary: 'Get all personal access tokens (PATs) for the current user.',
      description:
        'Returns all of the [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens) (PATs) belonging to the current user.',
      responses: {
        '200': {
          description: '#/components/schemas/patsSchema',
          content: { 'application/json': { schema: resolver(PatsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user/tokens',
    describeRoute({
      tags: ['Personal access tokens'],
      operationId: 'createPat',
      summary: 'Create a new personal access token (PAT) for the current user.',
      description:
        'Creates a new [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens (PAT) belonging to the current user.',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(PatSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', CreatePatSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user/tokens/:id',
    describeRoute({
      tags: ['Personal access tokens'],
      operationId: 'deletePat',
      summary: 'Delete a personal access token (PAT) for the current user.',
      description:
        'Deletes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens) (PAT) belonging to the current user.',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/ui-config',
    describeRoute({
      tags: ['Admin UI'],
      summary: 'Get UI configuration',
      description: 'Retrieves the full configuration used to set up the Unleash Admin UI.',
      operationId: 'getUiConfig',
      responses: {
        '200': {
          description: 'uiConfigSchema',
          content: { 'application/json': { schema: resolver(UiConfigSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/ui-config/cors',
    describeRoute({
      tags: ['Admin UI'],
      summary: 'Sets allowed CORS origins',
      description: 'Sets Cross-Origin Resource Sharing headers for Frontend SDK API.',
      operationId: 'setCors',
      responses: { '204': { description: 'This response has no body.' } },
    }),
    validator('json', SetCorsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context',
    describeRoute({
      tags: ['Context'],
      summary: 'Gets configured context fields',
      description:
        'Returns all configured [Context fields](https://docs.getunleash.io/concepts/unleash-context) that have been created.',
      operationId: 'getContextFields',
      responses: {
        '200': {
          description: 'contextFieldsSchema',
          content: { 'application/json': { schema: resolver(ContextFieldsSchemaSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['project'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context',
    describeRoute({
      tags: ['Context'],
      operationId: 'createContextField',
      summary: 'Create a context field',
      description:
        'Endpoint that allows creation of [custom context fields](https://docs.getunleash.io/concepts/unleash-context#custom-context-fields)',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(ContextFieldSchemaSchema) } },
        },
      },
    }),
    validator('json', CreateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField',
    describeRoute({
      tags: ['Context'],
      summary: 'Gets context field',
      description:
        'Returns specific [context field](https://docs.getunleash.io/concepts/unleash-context) identified by the name in the path',
      operationId: 'getContextField',
      responses: {
        '200': {
          description: 'contextFieldSchema',
          content: { 'application/json': { schema: resolver(ContextFieldSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/context/:contextField',
    describeRoute({
      tags: ['Context'],
      summary: 'Update an existing context field',
      description:
        'Endpoint that allows updating a custom context field. Used to toggle stickiness and add/remove legal values for this context field',
      operationId: 'updateContextField',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ contextField: z.string() })),
    validator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField',
    describeRoute({
      tags: ['Context'],
      summary: 'Delete an existing context field',
      description:
        'Endpoint that allows deletion of a custom context field. Does not validate that context field is not in use, but since context field configuration is stored in a json blob for the strategy, existing strategies are safe.',
      operationId: 'deleteContextField',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/context/:contextField/strategies',
    describeRoute({
      tags: ['Strategies'],
      operationId: 'getStrategiesByContextField',
      summary: 'Get strategies that use a context field',
      description:
        "Retrieves a list of all strategies that use the specified context field. If the context field doesn't exist, returns an empty list of strategies",
      responses: {
        '200': {
          description: 'contextFieldStrategiesSchema',
          content: { 'application/json': { schema: resolver(ContextFieldStrategiesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/:contextField/legal-values',
    describeRoute({
      tags: ['Context'],
      summary: 'Add or update legal value for the context field',
      description:
        'Endpoint that allows adding or updating a single custom context field legal value. If the legal value already exists, it will be updated with the new description',
      operationId: 'updateContextFieldLegalValue',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ contextField: z.string() })),
    validator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/context/:contextField/legal-values/:legalValue',
    describeRoute({
      tags: ['Context'],
      summary: 'Delete legal value for the context field',
      description:
        'Removes the specified custom context field legal value. Does not validate that the legal value is not in use and does not remove usage from constraints that use it.',
      operationId: 'deleteContextFieldLegalValue',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ contextField: z.string(), legalValue: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/context/validate',
    describeRoute({
      tags: ['Context'],
      summary: 'Validate a context field',
      description:
        'Check whether the provided data can be used to create a context field. If the data is not valid, returns a 400 status code with the reason why it is not valid.',
      operationId: 'validateContextFieldName',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('json', NameSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/export',
    describeRoute({
      tags: ['Import/Export'],
      operationId: 'exportFeatures',
      responses: {
        '200': {
          description: 'exportResultSchema',
          content: { 'application/json': { schema: resolver(ExportResultSchemaSchema) } },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      description:
        "Exports all features listed in the `features` property from the environment specified in the request body. If set to `true`, the `downloadFile` property will let you download a file with the exported data. Otherwise, the export data is returned directly as JSON. Refer to the documentation for more information about [Unleash's export functionality](https://docs.getunleash.io/concepts/import-export#export-feature-flags).",
      summary: 'Export feature flags from an environment',
    }),
    validator('json', ExportQuerySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/validate',
    describeRoute({
      tags: ['Import/Export'],
      operationId: 'validateImport',
      responses: {
        '200': {
          description: 'importTogglesValidateSchema',
          content: { 'application/json': { schema: resolver(ImportTogglesValidateSchemaSchema) } },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      summary: 'Validate feature import data',
      description:
        'Validates a feature flag data set. Checks whether the data can be imported into the specified project and environment. The returned value is an object that contains errors, warnings, and permissions required to perform the import, as described in the [import documentation](https://docs.getunleash.io/concepts/import-export#import-feature-flags).',
    }),
    validator('json', ImportTogglesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/features-batch/import',
    describeRoute({
      tags: ['Import/Export'],
      operationId: 'importToggles',
      responses: {
        '200': { description: 'This response has no body.' },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      summary: 'Import feature flags',
      description:
        '[Import feature flags](https://docs.getunleash.io/concepts/import-export#import-feature-flags) into a specific project and environment.',
    }),
    validator('json', ImportTogglesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tags',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTags',
      summary: 'List all tags.',
      description: 'List all tags available in Unleash.',
      responses: {
        '200': {
          description: 'tagsSchema',
          content: { 'application/json': { schema: resolver(TagsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tags',
    describeRoute({
      tags: ['Tags'],
      operationId: 'createTag',
      summary: 'Create a new tag.',
      description: 'Create a new tag with the specified data.',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(TagWithVersionSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', CreateTagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tags/:type',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTagsByType',
      summary: 'List all tags of a given type.',
      description:
        'List all tags of a given type. If the tag type does not exist it returns an empty list.',
      responses: {
        '200': {
          description: 'tagsSchema',
          content: { 'application/json': { schema: resolver(TagsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tags/:type/:value',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTag',
      summary: 'Get a tag by type and value.',
      description:
        'Get a tag by type and value. Can be used to check whether a given tag already exists in Unleash or not.',
      responses: {
        '200': {
          description: 'tagWithVersionSchema',
          content: { 'application/json': { schema: resolver(TagWithVersionSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ type: z.string(), value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tags/:type/:value',
    describeRoute({
      tags: ['Tags'],
      operationId: 'deleteTag',
      summary: 'Delete a tag.',
      description:
        'Delete a tag by type and value. When a tag is deleted all references to the tag are removed.',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ type: z.string(), value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tags/:type/:value/rename',
    describeRoute({
      tags: ['Tags'],
      operationId: 'renameTag',
      summary: 'Rename a tag.',
      description:
        'Change the value of a tag. Every feature flag that has the tag gets the new value. If a tag with the new value already exists, the two are merged.',
      responses: {
        '200': {
          description: 'tagWithVersionSchema',
          content: { 'application/json': { schema: resolver(TagWithVersionSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ type: z.string(), value: z.string() })),
    validator('json', RenameTagSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTagTypes',
      summary: 'Get all tag types',
      description: 'Get a list of all available tag types.',
      responses: {
        '200': {
          description: 'tagTypesSchema',
          content: { 'application/json': { schema: resolver(TagTypesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tag-types',
    describeRoute({
      tags: ['Tags'],
      operationId: 'createTagType',
      summary: 'Create a tag type',
      description: 'Create a new tag type.',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(TagTypeSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', TagTypeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/tag-types/validate',
    describeRoute({
      tags: ['Tags'],
      operationId: 'validateTagType',
      summary: 'Validate a tag type',
      description:
        'Validates whether if the body of the request is a valid tag and whether the a tag type with that name already exists or not. If a tag type with the same name exists, this operation will return a 409 status code.',
      responses: {
        '200': {
          description: 'validateTagTypeSchema',
          content: { 'application/json': { schema: resolver(ValidateTagTypeSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', TagTypeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types/:name',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTagType',
      summary: 'Get a tag type',
      description: 'Get a tag type by name.',
      responses: {
        '200': {
          description: 'tagTypeSchema',
          content: { 'application/json': { schema: resolver(TagTypeSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/tag-types/:name',
    describeRoute({
      tags: ['Tags'],
      operationId: 'updateTagType',
      summary: 'Update a tag type',
      description: 'Update the configuration for the specified tag type.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', UpdateTagTypeSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/tag-types/:name',
    describeRoute({
      tags: ['Tags'],
      operationId: 'deleteTagType',
      summary: 'Delete a tag type',
      description:
        'Deletes a tag type. If any features have tags of this type, those tags will be deleted.',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/tag-types/:name/values',
    describeRoute({
      tags: ['Tags'],
      operationId: 'getTagValuesWithUsage',
      summary: 'Get the values of a tag type with their usage',
      description:
        'Get a page of the values of a tag type, sorted by value, with how many active and archived flags use each value. Flags in projects the user cannot access are not counted.',
      responses: {
        '200': {
          description: 'tagValuesUsageSchema',
          content: { 'application/json': { schema: resolver(TagValuesUsageSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons',
    describeRoute({
      summary: 'Get all addons and providers',
      description: 'Retrieve all addons and providers that are defined on this Unleash instance.',
      tags: ['Addons'],
      operationId: 'getAddons',
      responses: {
        '200': {
          description: 'addonsSchema',
          content: { 'application/json': { schema: resolver(AddonsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ project: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addons',
    describeRoute({
      summary: 'Create a new addon',
      description:
        'Create an addon instance. The addon must use one of the providers available on this Unleash instance.',
      tags: ['Addons'],
      operationId: 'createAddon',
      responses: {
        '200': {
          description: 'addonSchema',
          content: { 'application/json': { schema: resolver(AddonSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTooLarge'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You provided more data than we can handle. Unleash accepts at most X MB.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons/:id',
    describeRoute({
      summary: 'Get a specific addon',
      description:
        'Retrieve information about the addon whose ID matches the ID in the request URL.',
      tags: ['Addons'],
      operationId: 'getAddon',
      responses: {
        '200': {
          description: 'addonSchema',
          content: { 'application/json': { schema: resolver(AddonSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/addons/:id',
    describeRoute({
      summary: 'Update an addon',
      description:
        "Update the addon with a specific ID. Any fields in the update object will be updated. Properties that are not included in the update object will not be affected. To empty a property, pass `null` as that property's value.\n\nNote: passing `null` as a value for the description property will set it to an empty string.",
      tags: ['Addons'],
      operationId: 'updateAddon',
      responses: {
        '200': {
          description: 'addonSchema',
          content: { 'application/json': { schema: resolver(AddonSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTooLarge'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You provided more data than we can handle. Unleash accepts at most X MB.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/addons/:id',
    describeRoute({
      summary: 'Delete an addon',
      description: 'Delete the addon specified by the ID in the request path.',
      tags: ['Addons'],
      operationId: 'deleteAddon',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/addons/:id/events',
    describeRoute({
      tags: ['Addons'],
      operationId: 'getIntegrationEvents',
      summary: 'Get integration events for a specific integration configuration.',
      description:
        'Returns a list of integration events belonging to a specific integration configuration, identified by its id.',
      responses: {
        '200': {
          description: '#/components/schemas/integrationEventsSchema',
          content: { 'application/json': { schema: resolver(IntegrationEventsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens',
    describeRoute({
      tags: ['API tokens'],
      operationId: 'getAllApiTokens',
      summary: 'Get API tokens',
      description:
        'Retrieves all API tokens that exist in the Unleash instance. Use `appName` to get only the tokens linked to an application.',
      responses: {
        '200': {
          description: 'apiTokensSchema',
          content: { 'application/json': { schema: resolver(ApiTokensSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        appName: z
          .string()
          .regex(/^IS:.+$/)
          .meta({ examples: ['IS:my-application-name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/api-tokens',
    describeRoute({
      tags: ['API tokens'],
      operationId: 'createApiToken',
      summary: 'Create API token',
      description:
        'Create an API token of a specific type: one of client, admin, frontend, backend.',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(ApiTokenSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', CreateApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/api-tokens/:name',
    describeRoute({
      tags: ['API tokens'],
      operationId: 'getApiTokensByName',
      summary: 'Get API tokens by name',
      description:
        'Retrieves all API tokens that match a given token name. Because token names are not unique, this endpoint will always return a list. If no tokens with the provided name exist, the list will be empty. Otherwise, it will contain all the tokens with the given name.',
      responses: {
        '200': {
          description: 'apiTokensSchema',
          content: { 'application/json': { schema: resolver(ApiTokensSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/api-tokens/:token',
    describeRoute({
      tags: ['API tokens'],
      operationId: 'updateApiToken',
      summary: 'Update API token',
      description:
        "Updates an existing API token with a new expiry date. The `token` path parameter is the token's `secret`. If the token does not exist, this endpoint returns a 200 OK, but does nothing.",
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    validator('json', UpdateApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/api-tokens/:token',
    describeRoute({
      tags: ['API tokens'],
      summary: 'Delete API token',
      description:
        "Deletes an existing API token. The `token` path parameter is the token's `secret`. If the token does not exist, this endpoint returns a 200 OK, but does nothing.",
      operationId: 'deleteApiToken',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user-admin/inactive',
    describeRoute({
      operationId: 'getInactiveUsers',
      summary: 'Gets inactive users',
      description:
        'Gets all inactive users. An inactive user is a user that has not logged in in the last 180 days',
      tags: ['Users'],
      responses: {
        '200': {
          description: 'inactiveUsersSchema',
          content: { 'application/json': { schema: resolver(InactiveUsersSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/inactive/delete',
    describeRoute({
      operationId: 'deleteInactiveUsers',
      summary: 'Deletes inactive users',
      description: 'Deletes users present in the id list passed in',
      tags: ['Users'],
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', IdsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user-admin/inactive/delete',
    describeRoute({
      operationId: 'bulkDeleteInactiveUsers',
      summary: '[BETA] Deletes inactive users',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nDeletes all inactive users. An inactive user is a user that has not logged in in the last 180 days',
      tags: ['Users'],
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/validate-password',
    describeRoute({
      tags: ['Users'],
      operationId: 'validateUserPassword',
      summary: 'Validate password for a user',
      description:
        'Validate the password strength. Minimum 10 characters, uppercase letter, number, special character.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/:id/change-password',
    describeRoute({
      tags: ['Users'],
      operationId: 'changeUserPassword',
      summary: 'Change password for a user',
      description: 'Change password for a user as an admin',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin/reset-password',
    describeRoute({
      tags: ['Users'],
      operationId: 'resetUserPassword',
      summary: 'Reset user password',
      description: 'Reset user password as an admin',
      responses: {
        '200': {
          description: 'resetPasswordSchema',
          content: { 'application/json': { schema: resolver(ResetPasswordSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', IdSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user-admin',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUsers',
      summary:
        'Get all users and [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles)',
      description: 'Will return all users and all available root roles for the Unleash instance.',
      responses: {
        '200': {
          description: 'usersSchema',
          content: { 'application/json': { schema: resolver(UsersSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/user-admin',
    describeRoute({
      tags: ['Users'],
      operationId: 'createUser',
      summary: 'Create a new user',
      description: 'Creates a new user with the given root role.',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(CreateUserResponseSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', CreateUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user-admin/search',
    describeRoute({
      tags: ['Users'],
      operationId: 'searchUsers',
      summary: 'Search users',
      description:
        ' It will preform a simple search based on name and email matching the given query. Requires minimum 2 characters',
      responses: {
        '200': {
          description: 'usersSearchSchema',
          content: { 'application/json': { schema: resolver(UsersSearchSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ q: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user-admin/access',
    describeRoute({
      tags: ['Users'],
      operationId: 'getBaseUsersAndGroups',
      summary: 'Get basic user and group information',
      description: 'Get a subset of user and group information eligible even for non-admin users',
      responses: {
        '200': {
          description: 'usersGroupsBaseSchema',
          content: { 'application/json': { schema: resolver(UsersGroupsBaseSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user-admin/admin-count',
    describeRoute({
      tags: ['Users'],
      operationId: 'getAdminCount',
      summary: 'Get total count of admin accounts',
      description:
        'Get a total count of admins with password, without password and admin service accounts',
      responses: {
        '200': {
          description: 'adminCountSchema',
          content: { 'application/json': { schema: resolver(AdminCountSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/user-admin/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'getUser',
      summary: 'Get user',
      description: 'Will return a single user by id',
      responses: {
        '200': {
          description: 'userSchema',
          content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/user-admin/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'updateUser',
      summary: 'Update a user',
      description: 'Only the explicitly specified fields get updated.',
      responses: {
        '200': {
          description: 'createUserResponseSchema',
          content: { 'application/json': { schema: resolver(CreateUserResponseSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', UpdateUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user-admin/:id',
    describeRoute({
      tags: ['Users'],
      operationId: 'deleteUser',
      summary: 'Delete a user',
      description: 'Deletes the user with the given userId',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/user-admin/scim-users',
    describeRoute({
      tags: ['Users'],
      operationId: 'deleteScimUsers',
      summary: 'Delete all SCIM users',
      description: 'Deletes all users managed by SCIM',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/feedback',
    describeRoute({
      tags: ['Admin UI'],
      operationId: 'createFeedback',
      summary: 'Send Unleash feedback',
      description:
        'Sends feedback gathered from the Unleash UI to the Unleash server. Must be called with a token with an identifiable user (either from being sent from the UI or from using a [PAT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens)).',
      responses: {
        '200': {
          description: 'feedbackResponseSchema',
          content: { 'application/json': { schema: resolver(FeedbackResponseSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', FeedbackCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/feedback/:id',
    describeRoute({
      tags: ['Admin UI'],
      operationId: 'updateFeedback',
      summary: 'Update Unleash feedback',
      description:
        'Updates the feedback with the provided ID. Only provided fields are updated. Fields left out are left untouched. Must be called with a token with an identifiable user (either from being sent from the UI or from using a [PAT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens)).',
      responses: {
        '200': {
          description: 'feedbackResponseSchema',
          content: { 'application/json': { schema: resolver(FeedbackResponseSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', FeedbackUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/overview',
    describeRoute({
      tags: ['Projects'],
      operationId: 'getProjectOverview',
      summary: 'Get an overview of a project.',
      description:
        'This endpoint returns an overview of the specified projects stats, project health, number of members, which environments are configured, and the features types in the project.',
      responses: {
        '200': {
          description: 'projectOverviewSchema',
          content: { 'application/json': { schema: resolver(ProjectOverviewSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dora',
    describeRoute({
      deprecated: true,
      tags: ['Projects'],
      operationId: 'getProjectDora',
      summary: 'Get an overview project dora metrics.',
      description: 'This endpoint returns an overview of the specified dora metrics',
      responses: {
        '200': {
          description: 'projectDoraMetricsSchema',
          content: { 'application/json': { schema: resolver(ProjectDoraMetricsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/applications',
    describeRoute({
      tags: ['Projects'],
      operationId: 'getProjectApplications',
      summary: 'Get a list of all applications for a project.',
      description: 'This endpoint returns an list of all the applications for a project.',
      responses: {
        '200': {
          description: 'projectApplicationsSchema',
          content: { 'application/json': { schema: resolver(ProjectApplicationsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['first_app'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/flag-creators',
    describeRoute({
      tags: ['Projects'],
      operationId: 'getProjectFlagCreators',
      summary: 'Get a list of all flag creators for a project.',
      description: 'This endpoint returns every user who created a flag in the project.',
      responses: {
        '200': {
          description: 'projectFlagCreatorsSchema',
          content: { 'application/json': { schema: resolver(ProjectFlagCreatorsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/sdks/outdated',
    describeRoute({
      tags: ['Projects'],
      operationId: 'getOutdatedProjectSdks',
      summary: 'Get outdated project SDKs',
      description: 'Returns a list of the outdated SDKS with the applications using them.',
      responses: {
        '200': {
          description: 'outdatedSdksSchema',
          content: { 'application/json': { schema: resolver(OutdatedSdksSchemaSchema) } },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    describeRoute({
      summary: 'Get a feature environment',
      description:
        'Information about the enablement status and strategies for a feature flag in specified environment.',
      tags: ['Features'],
      operationId: 'getFeatureEnvironment',
      responses: {
        '200': {
          description: 'featureEnvironmentSchema',
          content: { 'application/json': { schema: resolver(FeatureEnvironmentSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    describeRoute({
      summary: 'Disable a feature flag',
      description: 'Disable a feature flag in the specified environment.',
      tags: ['Features'],
      operationId: 'toggleFeatureEnvironmentOff',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    describeRoute({
      summary: 'Enable a feature flag',
      description: 'Enable a feature flag in the specified environment.',
      tags: ['Features'],
      operationId: 'toggleFeatureEnvironmentOn',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    describeRoute({
      tags: ['Features'],
      summary: 'Bulk enable a list of features',
      description: 'This endpoint enables multiple feature flags.',
      operationId: 'bulkToggleFeaturesEnvironmentOn',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTooLarge'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You provided more data than we can handle. Unleash accepts at most X MB.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), environment: z.string() })),
    validator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    describeRoute({
      tags: ['Features'],
      summary: 'Bulk disable a list of features',
      description: 'This endpoint disables multiple feature flags.',
      operationId: 'bulkToggleFeaturesEnvironmentOff',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTooLarge'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You provided more data than we can handle. Unleash accepts at most X MB.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), environment: z.string() })),
    validator('json', BulkToggleFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    describeRoute({
      tags: ['Features'],
      summary: 'Get feature flag strategies',
      operationId: 'getFeatureStrategies',
      description: 'Get strategies defined for a feature flag in the specified environment.',
      responses: {
        '200': {
          description: 'featureStrategySchema',
          content: { 'application/json': { schema: resolver(FeatureStrategySchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    describeRoute({
      tags: ['Features'],
      summary: 'Add a strategy to a feature flag',
      description: 'Add a strategy to a feature flag in the specified environment.',
      operationId: 'addFeatureStrategy',
      responses: {
        '200': {
          description: 'featureStrategySchema',
          content: { 'application/json': { schema: resolver(FeatureStrategySchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    validator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    describeRoute({
      tags: ['Features'],
      summary: 'Get a strategy configuration',
      description: 'Get a strategy configuration for an environment in a feature flag.',
      operationId: 'getFeatureStrategy',
      responses: {
        '200': {
          description: 'featureStrategySchema',
          content: { 'application/json': { schema: resolver(FeatureStrategySchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    describeRoute({
      tags: ['Features'],
      summary: 'Update a strategy',
      description:
        'Replace strategy configuration for a feature flag in the specified environment.',
      operationId: 'updateFeatureStrategy',
      responses: {
        '200': {
          description: 'featureStrategySchema',
          content: { 'application/json': { schema: resolver(FeatureStrategySchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    validator('json', UpdateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    describeRoute({
      tags: ['Features'],
      summary: 'Delete a strategy from a feature flag',
      description:
        'Delete a strategy configuration from a feature flag in the specified environment.',
      operationId: 'deleteFeatureStrategy',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    describeRoute({
      tags: ['Features'],
      summary: 'Change specific properties of a strategy',
      description: 'Change specific properties of a strategy configuration in a feature flag.',
      operationId: 'patchFeatureStrategy',
      responses: {
        '200': {
          description: 'featureStrategySchema',
          content: { 'application/json': { schema: resolver(FeatureStrategySchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        strategyId: z.string(),
      }),
    ),
    validator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    describeRoute({
      tags: ['Features'],
      operationId: 'setStrategySortOrder',
      summary: 'Set strategy sort order',
      description: 'Set the sort order of the provided list of strategies.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    validator('json', SetStrategySortOrderSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features',
    describeRoute({
      summary: 'Get all features in a project',
      description: 'A list of all features for the specified project.',
      tags: ['Features'],
      operationId: 'getFeatures',
      responses: {
        '200': {
          description: 'projectFeaturesSchema',
          content: { 'application/json': { schema: resolver(ProjectFeaturesSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('query', z.object({ view: z.literal('core').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features',
    describeRoute({
      summary: 'Add a new feature flag',
      description: 'Create a new feature flag in a specified project.',
      tags: ['Features'],
      operationId: 'createFeature',
      responses: {
        '200': {
          description: 'featureSchema',
          content: { 'application/json': { schema: resolver(FeatureSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', CreateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/clone',
    describeRoute({
      summary: 'Clone a feature flag',
      description:
        'Creates a copy of the specified feature flag. The copy can be created in any project.',
      tags: ['Features'],
      operationId: 'cloneFeature',
      responses: {
        '200': {
          description: 'featureSchema',
          content: { 'application/json': { schema: resolver(FeatureSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    validator('json', CloneFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName',
    describeRoute({
      operationId: 'getFeature',
      tags: ['Features'],
      summary: 'Get a feature',
      description:
        'This endpoint returns the information about the requested feature if the feature belongs to the specified project.',
      responses: {
        '200': {
          description: 'featureSchema',
          content: { 'application/json': { schema: resolver(FeatureSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName',
    describeRoute({
      tags: ['Features'],
      operationId: 'updateFeature',
      summary: 'Update a feature flag',
      description:
        'Updates the specified feature if the feature belongs to the specified project. Only the provided properties are updated; any feature properties left out of the request body are left untouched.',
      responses: {
        '200': {
          description: 'featureSchema',
          content: { 'application/json': { schema: resolver(FeatureSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    validator('json', UpdateFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName',
    describeRoute({
      tags: ['Features'],
      operationId: 'archiveFeature',
      summary: 'Archive a feature flag',
      description:
        'This endpoint archives the specified feature if the feature belongs to the specified project.',
      responses: {
        '202': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName',
    describeRoute({
      tags: ['Features'],
      operationId: 'patchFeature',
      summary: 'Modify a feature flag',
      description: 'Change specific properties of a feature flag.',
      responses: {
        '200': {
          description: 'featureSchema',
          content: { 'application/json': { schema: resolver(FeatureSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    validator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/stale',
    describeRoute({
      tags: ['Features'],
      operationId: 'staleFeatures',
      summary: 'Mark features as stale / not stale',
      description:
        "This endpoint marks the provided list of features as either [stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-flags) or not stale depending on the request body you send. Any provided features that don't exist are ignored.",
      responses: {
        '202': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', BatchStaleSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/tags',
    describeRoute({
      tags: ['Tags'],
      operationId: 'addTagToFeatures',
      summary: 'Adds a tag to the specified features',
      description: 'Add a tag to a list of features. Create tags if needed.',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', TagsBulkAddSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    describeRoute({
      tags: ['Dependencies'],
      summary: 'Add a feature dependency.',
      description:
        'Add a dependency to a parent feature. Each environment will resolve corresponding dependency independently.',
      operationId: 'addFeatureDependency',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), child: z.string() })),
    validator('json', CreateDependentFeatureSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    describeRoute({
      tags: ['Dependencies'],
      summary: 'Deletes feature dependencies.',
      description: 'Remove dependencies to all parent features.',
      operationId: 'deleteFeatureDependencies',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), child: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies/:parent',
    describeRoute({
      tags: ['Dependencies'],
      summary: 'Deletes a feature dependency.',
      description: 'Remove a dependency to a parent feature.',
      operationId: 'deleteFeatureDependency',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), child: z.string(), parent: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:child/parents',
    describeRoute({
      tags: ['Dependencies'],
      summary: 'List parent options.',
      description: 'List available parents who have no transitive dependencies.',
      operationId: 'listParentOptions',
      responses: {
        '200': {
          description: 'parentFeatureOptionsSchema',
          content: { 'application/json': { schema: resolver(ParentFeatureOptionsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), child: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:parent/parent-variants',
    describeRoute({
      tags: ['Dependencies'],
      summary: 'List parent feature variants.',
      description:
        'List available parent variants across all strategy variants and feature environment variants.',
      operationId: 'listParentVariantOptions',
      responses: {
        '200': {
          description: 'parentVariantOptionsSchema',
          content: { 'application/json': { schema: resolver(ParentVariantOptionsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), parent: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/dependencies',
    describeRoute({
      tags: ['Dependencies'],
      summary: 'Check dependencies exist.',
      description: 'Check if any dependencies exist in this Unleash instance',
      operationId: 'checkDependenciesExist',
      responses: {
        '200': {
          description: 'dependenciesExistSchema',
          content: { 'application/json': { schema: resolver(DependenciesExistSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments',
    describeRoute({
      tags: ['Projects'],
      operationId: 'addEnvironmentToProject',
      summary: 'Add an environment to a project.',
      description:
        'This endpoint adds the provided environment to the specified project, with optional support for enabling and disabling change requests for the environment and project.',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', ProjectEnvironmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/environments/:environment',
    describeRoute({
      tags: ['Projects'],
      operationId: 'removeEnvironmentFromProject',
      summary: 'Remove an environment from a project.',
      description: 'This endpoint removes the specified environment from the project.',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), environment: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    describeRoute({
      tags: ['Projects'],
      operationId: 'addDefaultStrategyToProjectEnvironment',
      summary: 'Set environment-default strategy',
      description:
        'Sets a default strategy for this environment. Unleash will use this strategy by default when enabling a feature flag. Use the wild card "*" for `:environment` to add to all environments. ',
      responses: {
        '200': {
          description: 'createFeatureStrategySchema',
          content: { 'application/json': { schema: resolver(CreateFeatureStrategySchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), environment: z.string() })),
    validator('json', CreateFeatureStrategySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/health-report',
    describeRoute({
      tags: ['Projects'],
      deprecated: true,
      operationId: 'getProjectHealthReport',
      summary: 'Get a health report for a project.',
      description:
        'This endpoint returns a health report for the specified project. This data is used for [the technical debt insights](https://docs.getunleash.io/concepts/technical-debt)',
      responses: {
        '200': {
          description: 'healthReportSchema',
          content: { 'application/json': { schema: resolver(HealthReportSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    describeRoute({
      summary: 'Get variants for a feature in an environment',
      description:
        'Returns the variants for a feature in a specific environment. If the feature has no variants it will return an empty array of variants',
      tags: ['Features'],
      operationId: 'getEnvironmentFeatureVariants',
      responses: {
        '200': {
          description: 'featureVariantsSchema',
          content: { 'application/json': { schema: resolver(FeatureVariantsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    describeRoute({
      summary: 'Create (overwrite) variants for a feature in an environment',
      description:
        'This overwrites the current variants for the feature flag in the :featureName parameter for the :environment parameter.\n\nThe backend will validate the input for the following invariants:\n\n* If there are variants, there needs to be at least one variant with `weightType: variable`\n\n* The sum of the weights of variants with `weightType: fix` must be strictly less than 1000 (< 1000)\n\nThe backend will also distribute remaining weight up to 1000 after adding the variants with `weightType: fix` together amongst the variants of `weightType: variable`',
      tags: ['Features'],
      operationId: 'overwriteEnvironmentFeatureVariants',
      responses: {
        '200': {
          description: 'featureVariantsSchema',
          content: { 'application/json': { schema: resolver(FeatureVariantsSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    validator('json', VariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    describeRoute({
      summary: "Patch a feature's variants in an environment",
      description:
        'Apply a list of patches to the features environments in the specified environment. The patch objects should conform to the [JSON-patch format (RFC 6902)](https://www.rfc-editor.org/rfc/rfc6902).',
      tags: ['Features'],
      operationId: 'patchEnvironmentsFeatureVariants',
      responses: {
        '200': {
          description: 'featureVariantsSchema',
          content: { 'application/json': { schema: resolver(FeatureVariantsSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    ),
    validator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    describeRoute({
      tags: ['Features'],
      operationId: 'overwriteFeatureVariantsOnEnvironments',
      summary: 'Create (overwrite) variants for a feature flag in multiple environments',
      description:
        'This overwrites the current variants for the feature flag in the :featureName parameter for the :environment parameter.',
      responses: {
        '200': {
          description: 'featureVariantsSchema',
          content: { 'application/json': { schema: resolver(FeatureVariantsSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    validator('json', PushVariantsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/api-tokens',
    describeRoute({
      tags: ['Projects'],
      operationId: 'getProjectApiTokens',
      summary: 'Get api tokens for project.',
      description:
        'Returns the project-specific [API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) that have been created for this project.',
      responses: {
        '200': {
          description: 'apiTokensSchema',
          content: { 'application/json': { schema: resolver(ApiTokensSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/api-tokens',
    describeRoute({
      tags: ['Projects'],
      operationId: 'createProjectApiToken',
      summary: 'Create a project API token.',
      description:
        'Endpoint that allows creation of [project API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#api-token-visibility) for the specified project.',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(ApiTokenSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', CreateProjectApiTokenSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/api-tokens/:token',
    describeRoute({
      tags: ['Projects'],
      operationId: 'deleteProjectApiToken',
      summary: 'Delete a project API token.',
      description:
        "This operation deletes the API token specified in the request URL. If the token doesn't exist, returns an OK response (status code 200).",
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/delete',
    describeRoute({
      tags: ['Archive'],
      operationId: 'deleteFeatures',
      description: 'This endpoint deletes the specified features, that are in archive.',
      summary: 'Deletes a list of features',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/revive',
    describeRoute({
      tags: ['Archive'],
      operationId: 'reviveFeatures',
      description: 'This endpoint revives the specified features.',
      summary: 'Revives a list of features',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive/validate',
    describeRoute({
      tags: ['Features'],
      operationId: 'validateArchiveFeatures',
      description: 'This endpoint return info about the archive features impact.',
      summary: 'Validates archive features',
      responses: {
        '200': {
          description: 'validateArchiveFeaturesSchema',
          content: {
            'application/json': { schema: resolver(ValidateArchiveFeaturesSchemaSchema) },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/archive',
    describeRoute({
      tags: ['Features'],
      operationId: 'archiveFeatures',
      description:
        "This endpoint archives the specified features. Any features that are already archived or that don't exist are ignored. All existing features (whether already archived or not) that are provided must belong to the specified project.",
      summary: 'Archives a list of features',
      responses: {
        '202': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', BatchFeaturesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/insights',
    describeRoute({
      deprecated: true,
      tags: ['Projects'],
      operationId: 'getProjectInsights',
      summary: 'Get an overview of a project insights.',
      description:
        'This endpoint returns insights into the specified projects stats, health, lead time for changes, feature types used, members and change requests.',
      responses: {
        '200': {
          description: 'projectInsightsSchema',
          content: { 'application/json': { schema: resolver(ProjectInsightsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/status',
    describeRoute({
      tags: ['Projects'],
      operationId: 'getProjectStatus',
      summary: 'Get project status',
      description:
        'This endpoint returns information on the status the project, including activities, health, resources, and aggregated flag lifecycle data.',
      responses: {
        '200': {
          description: 'projectStatusSchema',
          content: { 'application/json': { schema: resolver(ProjectStatusSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle',
    describeRoute({
      tags: ['Features'],
      summary: 'Get feature lifecycle',
      description: 'Information about the lifecycle stages of the feature.',
      operationId: 'getFeatureLifecycle',
      responses: {
        '200': {
          description: 'featureLifecycleSchema',
          content: { 'application/json': { schema: resolver(FeatureLifecycleSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    describeRoute({
      tags: ['Features'],
      summary: 'Set feature completed',
      description: 'This will set the feature as completed.',
      operationId: 'complete',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    validator('json', FeatureLifecycleCompletedSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    describeRoute({
      tags: ['Features'],
      summary: 'Set feature uncompleted',
      description: 'This will set the feature as uncompleted.',
      operationId: 'uncomplete',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/link',
    describeRoute({
      tags: ['Features'],
      operationId: 'createFeatureLink',
      summary: 'Create a feature link',
      description: 'Create a new link for a feature.',
      responses: {
        '204': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    validator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    describeRoute({
      tags: ['Features'],
      operationId: 'updateFeatureLink',
      summary: 'Update a feature link',
      description: 'Update an existing feature link.',
      responses: {
        '204': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), linkId: z.string() }),
    ),
    validator('json', LinkSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    describeRoute({
      tags: ['Features'],
      operationId: 'deleteFeatureLink',
      summary: 'Delete a feature link',
      description: 'Delete a feature link by id.',
      responses: {
        '204': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), featureName: z.string(), linkId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context',
    describeRoute({
      tags: ['Context'],
      summary: '[BETA] Gets configured context fields',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns all configured [Context fields](https://docs.getunleash.io/concepts/unleash-context) that have been created.',
      operationId: 'getContextFieldsForProject',
      responses: {
        '200': {
          description: 'contextFieldsSchema',
          content: { 'application/json': { schema: resolver(ContextFieldsSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator(
      'query',
      z.object({
        include: z
          .string()
          .meta({ examples: ['project'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context',
    describeRoute({
      tags: ['Context'],
      operationId: 'createContextFieldForProject',
      summary: '[BETA] Create a context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows creation of [custom context fields](https://docs.getunleash.io/concepts/unleash-context#custom-context-fields)',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(ContextFieldSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', CreateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField',
    describeRoute({
      tags: ['Context'],
      summary: '[BETA] Gets context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns specific [context field](https://docs.getunleash.io/concepts/unleash-context) identified by the name in the path',
      operationId: 'getContextFieldForProject',
      responses: {
        '200': {
          description: 'contextFieldSchema',
          content: { 'application/json': { schema: resolver(ContextFieldSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/context/:contextField',
    describeRoute({
      tags: ['Context'],
      summary: '[BETA] Update an existing context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows updating a custom context field. Used to toggle stickiness and add/remove legal values for this context field',
      operationId: 'updateContextFieldForProject',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    validator('json', UpdateContextFieldSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField',
    describeRoute({
      tags: ['Context'],
      summary: '[BETA] Delete an existing context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows deletion of a custom context field. Does not validate that context field is not in use, but since context field configuration is stored in a json blob for the strategy, existing strategies are safe.',
      operationId: 'deleteContextFieldForProject',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField/strategies',
    describeRoute({
      tags: ['Strategies'],
      operationId: 'getStrategiesByContextFieldForProject',
      summary: '[BETA] Get strategies that use a context field',
      description:
        "**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRetrieves a list of all strategies that use the specified context field. If the context field doesn't exist, returns an empty list of strategies",
      responses: {
        '200': {
          description: 'contextFieldStrategiesSchema',
          content: { 'application/json': { schema: resolver(ContextFieldStrategiesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    describeRoute({
      tags: ['Context'],
      summary: '[BETA] Add or update legal value for the context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows adding or updating a single custom context field legal value. If the legal value already exists, it will be updated with the new description',
      operationId: 'updateContextFieldLegalValueForProject',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ projectId: z.string(), contextField: z.string() })),
    validator('json', LegalValueSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    describeRoute({
      tags: ['Context'],
      summary: '[BETA] Delete legal value for the context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRemoves the specified custom context field legal value. Does not validate that the legal value is not in use and does not remove usage from constraints that use it.',
      operationId: 'deleteContextFieldLegalValueForProject',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator(
      'param',
      z.object({ projectId: z.string(), contextField: z.string(), legalValue: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/context/validate',
    describeRoute({
      tags: ['Context'],
      summary: '[BETA] Validate a context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nCheck whether the provided data can be used to create a context field. If the data is not valid, returns a 400 status code with the reason why it is not valid.',
      operationId: 'validateContextFieldNameForProject',
      responses: { '200': { description: 'This response has no body.' } },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', NameSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/projects/:projectId/addons',
    describeRoute({
      summary: '[BETA] Get all addons for a project',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRetrieve the addons that belong to this project, along with the providers that are available on this Unleash instance.',
      tags: ['Addons'],
      operationId: 'getAddonsForProject',
      responses: {
        '200': {
          description: 'addonsSchema',
          content: { 'application/json': { schema: resolver(AddonsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/addons',
    describeRoute({
      summary: '[BETA] Create a new addon for a project',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nCreate an addon instance belonging to this project. The addon must use one of the providers available on this Unleash instance.',
      tags: ['Addons'],
      operationId: 'createAddonForProject',
      responses: {
        '200': {
          description: 'addonSchema',
          content: { 'application/json': { schema: resolver(AddonSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTooLarge'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You provided more data than we can handle. Unleash accepts at most X MB.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    validator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/projects/:projectId/addons/:id',
    describeRoute({
      summary: "[BETA] Update one of a project's addons",
      description:
        "**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUpdate the addon with a specific ID. Any fields in the update object will be updated. Properties that are not included in the update object will not be affected. To empty a property, pass `null` as that property's value.\n\nNote: passing `null` as a value for the description property will set it to an empty string.",
      tags: ['Addons'],
      operationId: 'updateAddonForProject',
      responses: {
        '200': {
          description: 'addonSchema',
          content: { 'application/json': { schema: resolver(AddonSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTooLarge'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You provided more data than we can handle. Unleash accepts at most X MB.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), id: z.string() })),
    validator('json', AddonCreateUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/lifecycle/count',
    describeRoute({
      tags: ['Features'],
      summary: 'Get all features lifecycle stage count',
      description: 'Information about the number of features in each lifecycle stage.',
      operationId: 'getFeatureLifecycleStageCount',
      responses: {
        '200': {
          description: 'featureLifecycleCountSchema',
          content: { 'application/json': { schema: resolver(FeatureLifecycleCountSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/personal-dashboard',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get personal dashboard',
      description: 'Return all projects and flags that are relevant to the user.',
      operationId: 'getPersonalDashboard',
      responses: {
        '200': {
          description: 'personalDashboardSchema',
          content: { 'application/json': { schema: resolver(PersonalDashboardSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/personal-dashboard/:projectId',
    describeRoute({
      tags: ['Projects'],
      summary: 'Get personal project details',
      description:
        'Return personal dashboard project events, owners, user roles and onboarding status',
      operationId: 'getPersonalDashboardProjectDetails',
      responses: {
        '200': {
          description: 'personalDashboardProjectDetailsSchema',
          content: {
            'application/json': { schema: resolver(PersonalDashboardProjectDetailsSchemaSchema) },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/environments',
    describeRoute({
      tags: ['Environments'],
      summary: 'Get all environments',
      description: 'Retrieves all environments that exist in this Unleash instance.',
      operationId: 'getAllEnvironments',
      responses: {
        '200': {
          description: 'environmentsSchema',
          content: { 'application/json': { schema: resolver(EnvironmentsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/environments/:name',
    describeRoute({
      tags: ['Environments'],
      operationId: 'getEnvironment',
      summary: 'Get the environment with `name`',
      description: 'Retrieves the environment with `name` if it exists in this Unleash instance',
      responses: {
        '200': {
          description: 'environmentSchema',
          content: { 'application/json': { schema: resolver(EnvironmentSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/environments/project/:projectId',
    describeRoute({
      tags: ['Environments'],
      operationId: 'getProjectEnvironments',
      summary: 'Get the environments available to a project',
      description:
        'Gets the environments that are available for this project. An environment is available for a project if enabled in the [project configuration](https://docs.getunleash.io/concepts/environments#enable-an-environment)',
      responses: {
        '200': {
          description: 'environmentsProjectSchema',
          content: { 'application/json': { schema: resolver(EnvironmentsProjectSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/environments/sort-order',
    describeRoute({
      tags: ['Environments'],
      summary: 'Update environment sort orders',
      description:
        'Updates sort orders for the named environments. Environments not specified are unaffected.',
      operationId: 'updateSortOrder',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', SortOrderSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/on',
    describeRoute({
      tags: ['Environments'],
      summary: 'Toggle the environment with `name` on',
      description:
        'Makes it possible to enable this environment for a project. An environment must first be globally enabled using this endpoint before it can be enabled for a project',
      operationId: 'toggleEnvironmentOn',
      responses: {
        '204': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/environments/:name/off',
    describeRoute({
      tags: ['Environments'],
      summary: 'Toggle the environment with `name` off',
      description:
        'Removes this environment from the list of available environments for projects to use',
      operationId: 'toggleEnvironmentOff',
      responses: {
        '204': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/splash/:id',
    describeRoute({
      tags: ['Admin UI'],
      operationId: 'updateSplashSettings',
      summary: 'Update splash settings',
      description:
        'This operation updates splash settings for a user, indicating that they have seen a particualar splash screen.',
      responses: {
        '200': {
          description: 'splashResponseSchema',
          content: { 'application/json': { schema: resolver(SplashResponseSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/constraints/validate',
    describeRoute({
      tags: ['Features'],
      operationId: 'validateConstraint',
      summary: 'Validate constraint',
      description:
        'Validates a constraint definition. Checks whether the context field exists and whether the applied configuration is valid. Additional properties are not allowed on data objects that you send to this endpoint.',
      responses: {
        '204': { description: 'The constraint is valid' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ConstraintSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/invite-link/tokens',
    describeRoute({
      tags: ['Public signup tokens'],
      summary: 'Get public signup tokens',
      description: 'Retrieves all existing public signup tokens.',
      operationId: 'getAllPublicSignupTokens',
      responses: {
        '200': {
          description: 'publicSignupTokensSchema',
          content: { 'application/json': { schema: resolver(PublicSignupTokensSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/invite-link/tokens',
    describeRoute({
      tags: ['Public signup tokens'],
      operationId: 'createPublicSignupToken',
      summary: 'Create a public signup token',
      description:
        'Lets administrators create a invite link to share with colleagues.  People that join using the public invite are assigned the `Viewer` role',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(PublicSignupTokenSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', PublicSignupTokenCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/invite-link/tokens/:token',
    describeRoute({
      tags: ['Public signup tokens'],
      summary: 'Retrieve a token',
      description:
        "Get information about a specific token. The `:token` part of the URL should be the token's secret.",
      operationId: 'getPublicSignupToken',
      responses: {
        '200': {
          description: 'publicSignupTokenSchema',
          content: { 'application/json': { schema: resolver(PublicSignupTokenSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/invite-link/tokens/:token',
    describeRoute({
      tags: ['Public signup tokens'],
      operationId: 'updatePublicSignupToken',
      summary: 'Update a public signup token',
      description:
        "Update information about a specific token. The `:token` part of the URL should be the token's secret.",
      responses: {
        '200': {
          description: 'publicSignupTokenSchema',
          content: { 'application/json': { schema: resolver(PublicSignupTokenSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ token: z.string() })),
    validator('json', PublicSignupTokenUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/instance-admin/statistics/csv',
    describeRoute({
      tags: ['Instance Admin'],
      summary: 'Instance usage statistics',
      description:
        'Provides statistics about various features of Unleash to allow for reporting of usage for self-hosted customers. The response contains data such as the number of users, groups, features, strategies, versions, etc.',
      operationId: 'getInstanceAdminStatsCsv',
      responses: {
        '200': {
          description: 'instanceAdminStatsSchemaCsv',
          content: {
            'text/csv': {
              example:
                '"OIDCenabled","SAMLenabled","passwordAuthEnabled","SCIMenabled","clientApps","contextFields","environments","featureExports","featureImports","featureToggles","archivedFeatureToggles","groups","instanceId","projects","roles","customRootRoles","customRootRolesInUse","segments","strategies","sum","timestamp","users","licensedUsers","serviceAccounts","apiTokens","versionEnterprise","versionOSS","activeUsers","productionChanges","previousDayMetricsBucketsCount","maxEnvironmentStrategies","maxConstraints","maxConstraintValues","releaseTemplates","releasePlans","edgeInstanceUsage","readOnlyUsers"\ntrue,false,true,false,"[{""range"":""allTime"",""count"":15},{""range"":""30d"",""count"":9},{""range"":""7d"",""count"":5}]",6,2,0,0,29,10,3,"ed3861ae-78f9-4e8c-8e57-b57efc15f82b",4,5,2,1,2,8,"some-sha256-hash","2023-07-12T10:00:00.000Z",10,12,2,"{}","5.1.7","5.1.7","{""last90"":15,""last60"":12,""last30"":10,""last7"":5}","{""last30"":100,""last60"":200,""last90"":200}","{""variantCount"":100,""enabledCount"":200}",20,17,123,3,5,"{""2022-06"":2.345,""2022-07"":2.567,""2022-08"":2.789}",4',
              schema: resolver(z.string()),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/instance-admin/statistics',
    describeRoute({
      tags: ['Instance Admin'],
      operationId: 'getInstanceAdminStats',
      summary: 'Instance usage statistics',
      description:
        'Provides statistics about various features of Unleash to allow for reporting of usage for self-hosted customers. The response contains data such as the number of users, groups, features, strategies, versions, etc.',
      responses: {
        '200': {
          description: 'instanceAdminStatsSchema',
          content: { 'application/json': { schema: resolver(InstanceAdminStatsSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    describeRoute({
      tags: ['Features'],
      operationId: 'addFavoriteFeature',
      summary: 'Add feature to favorites',
      description: 'This endpoint marks the feature in the url as favorite',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    describeRoute({
      tags: ['Features'],
      operationId: 'removeFavoriteFeature',
      summary: 'Remove feature from favorites',
      description: 'This endpoint removes the feature in the url from favorites',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string(), featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/projects/:projectId/favorites',
    describeRoute({
      tags: ['Features'],
      summary: 'Add project to favorites',
      description: 'This endpoint marks the project in the url as favorite',
      operationId: 'addFavoriteProject',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/projects/:projectId/favorites',
    describeRoute({
      tags: ['Features'],
      summary: 'Remove project from favorites',
      description: 'This endpoint removes the project in the url from favorites',
      operationId: 'removeFavoriteProject',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/segments/validate',
    describeRoute({
      summary: 'Validates if a segment name exists',
      description:
        'Uses the name provided in the body of the request to validate if the given name exists or not',
      tags: ['Segments'],
      operationId: 'validateSegment',
      responses: {
        '204': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', NameSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/strategies/:strategyId',
    describeRoute({
      tags: ['Segments'],
      operationId: 'getSegmentsByStrategyId',
      summary: 'Get strategy segments',
      description:
        "Retrieve all segments that are referenced by the specified strategy. Returns an empty list of segments if the strategy ID doesn't exist.",
      responses: {
        '200': {
          description: 'segmentsSchema',
          content: { 'application/json': { schema: resolver(SegmentsSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ strategyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/segments/strategies',
    describeRoute({
      summary: 'Update strategy segments',
      description:
        'Sets the segments of the strategy specified to be exactly the ones passed in the payload. Any segments that were used by the strategy before will be removed if they are not in the provided list of segments.',
      tags: ['Strategies'],
      operationId: 'updateFeatureStrategySegments',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: {
            'application/json': { schema: resolver(UpdateFeatureStrategySegmentsSchemaSchema) },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', UpdateFeatureStrategySegmentsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id/strategies',
    describeRoute({
      tags: ['Segments'],
      operationId: 'getStrategiesBySegmentId',
      summary: 'Get strategies that reference segment',
      description: 'Retrieve all strategies that reference the specified segment.',
      responses: {
        '200': {
          description: 'segmentStrategiesSchema',
          content: { 'application/json': { schema: resolver(SegmentStrategiesSchemaSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments/:id',
    describeRoute({
      summary: 'Get a segment',
      description: 'Retrieves a segment based on its ID.',
      tags: ['Segments'],
      operationId: 'getSegment',
      responses: {
        '200': {
          description: 'adminSegmentSchema',
          content: { 'application/json': { schema: resolver(AdminSegmentSchemaSchema) } },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/segments/:id',
    describeRoute({
      summary: 'Update segment by id',
      description:
        'Updates the content of the segment with the provided payload. Requires `name` and `constraints` to be present. If `project` is not present, it will be set to `null`. Any other fields not specified will be left untouched.',
      tags: ['Segments'],
      operationId: 'updateSegment',
      responses: {
        '204': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', UpsertSegmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/segments/:id',
    describeRoute({
      summary: 'Deletes a segment by id',
      description: 'Deletes a segment by its id, if not found returns a 409 error',
      tags: ['Segments'],
      operationId: 'removeSegment',
      responses: {
        '204': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/segments',
    describeRoute({
      summary: 'Get all segments',
      description: 'Retrieves all segments that exist in this Unleash instance.',
      tags: ['Segments'],
      operationId: 'getSegments',
      responses: {
        '200': {
          description: 'segmentsSchema',
          content: { 'application/json': { schema: resolver(SegmentsSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/segments',
    describeRoute({
      summary: 'Create a new segment',
      description: 'Creates a new segment using the payload provided',
      tags: ['Segments'],
      operationId: 'createSegment',
      responses: {
        '201': {
          headers: {
            location: {
              description: 'The location of the newly created resource.',
              schema: { type: 'string', format: 'uri' },
            },
          },
          description: 'The resource was successfully created.',
          content: { 'application/json': { schema: resolver(AdminSegmentSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NameExistsError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['There is already a feature called "my-awesome-feature".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', UpsertSegmentSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/maintenance',
    describeRoute({
      summary: 'Get maintenance mode status',
      description: 'Tells you whether maintenance mode is enabled or disabled',
      tags: ['Maintenance'],
      operationId: 'getMaintenance',
      responses: {
        '200': {
          description: 'maintenanceSchema',
          content: { 'application/json': { schema: resolver(MaintenanceSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/maintenance',
    describeRoute({
      summary: 'Enabled/disabled maintenance mode',
      description:
        'Lets administrators put Unleash into a mostly read-only mode. While Unleash is in maintenance mode, users can not change any configuration settings',
      tags: ['Maintenance'],
      operationId: 'toggleMaintenance',
      responses: {
        '204': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ToggleMaintenanceSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/telemetry/settings',
    describeRoute({
      tags: ['Telemetry'],
      summary: 'Get telemetry settings',
      description:
        'Provides the configured settings for [telemetry information collection](https://docs.getunleash.io/privacy-and-compliance/data-privacy)',
      operationId: 'getTelemetrySettings',
      responses: {
        '200': {
          description: 'telemetrySettingsSchema',
          content: { 'application/json': { schema: resolver(TelemetrySettingsSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/search/features',
    describeRoute({
      tags: ['Search'],
      summary: 'Search and filter features',
      description: 'Search and filter by selected fields.',
      operationId: 'searchFeatures',
      responses: {
        '200': {
          description: 'searchFeaturesSchema',
          content: { 'application/json': { schema: resolver(SearchFeaturesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['feature_a'] })
          .exactOptional(),
        project: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:default'] })
          .exactOptional(),
        state: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:active'] })
          .exactOptional(),
        lifecycle: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:initial'] })
          .exactOptional(),
        type: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:release'] })
          .exactOptional(),
        createdBy: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:1'] })
          .exactOptional(),
        tag: z
          .string()
          .regex(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
          )
          .meta({ examples: ['INCLUDE:simple:my_tag'] })
          .exactOptional(),
        segment: z
          .string()
          .regex(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
          )
          .meta({ examples: ['INCLUDE:pro-users'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['production:enabled'] })),
          )
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        favoritesFirst: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        archived: z
          .string()
          .regex(/^IS:(true|false)$/)
          .meta({ examples: ['IS:true'] })
          .exactOptional(),
        favorite: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/)
          .meta({ examples: ['IS:true'] })
          .exactOptional(),
        createdAt: z
          .string()
          .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
          .exactOptional(),
        lastSeenAt: z
          .string()
          .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/search/events',
    describeRoute({
      operationId: 'searchEvents',
      tags: ['Events'],
      summary: 'Search for events',
      description: 'Allows searching for events that match the query parameter criteria.',
      responses: {
        '200': {
          description: 'eventSearchResponseSchema',
          content: { 'application/json': { schema: resolver(EventSearchResponseSchemaSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['admin@example.com'] })
          .exactOptional(),
        id: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
          .meta({ examples: ['IS:123'] })
          .exactOptional(),
        groupId: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
          .meta({ examples: ['IS:123'] })
          .exactOptional(),
        feature: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:myfeature'] })
          .exactOptional(),
        project: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:default'] })
          .exactOptional(),
        type: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:change-added'] })
          .exactOptional(),
        createdBy: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:2'] })
          .exactOptional(),
        from: z
          .string()
          .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS:2024-01-01'] })
          .exactOptional(),
        to: z
          .string()
          .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS:2024-01-31'] })
          .exactOptional(),
        offset: z
          .string()
          .default('0')
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .default('50')
          .meta({ examples: ['50'] })
          .exactOptional(),
        environment: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:production'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/flag-creators',
    describeRoute({
      tags: ['Users'],
      operationId: 'getFlagCreators',
      summary: '[BETA] List users who have created flags in accessible projects.',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns a paginated list of distinct users who have created flags in projects the caller can access. Supports search via `query` against user name, username, or email.',
      responses: {
        '200': {
          description: 'flagCreatorsSchema',
          content: { 'application/json': { schema: resolver(FlagCreatorsSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        q: z
          .string()
          .meta({ examples: ['ali'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/record-ui-error',
    describeRoute({
      tags: ['Admin UI'],
      operationId: 'uiObservability',
      summary: 'Accepts errors from the UI client',
      description:
        'This endpoint accepts error reports from the UI client, so that we can add observability on UI errors.',
      responses: {
        '204': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NoAccessError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You need the "UPDATE_ADDON" permission to perform this action in the "development" environment.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', RecordUiErrorSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/features/:featureName',
    describeRoute({
      operationId: 'getClientFeature',
      summary: 'Get a single feature flag',
      description:
        'Gets all the client data for a single flag. Contains the exact same information about a flag as the `/api/client/features` endpoint does, but only contains data about the specified flag. All SDKs should use `/api/client/features`',
      tags: ['Client'],
      responses: {
        '200': {
          description: 'clientFeatureSchema',
          content: { 'application/json': { schema: resolver(ClientFeatureSchemaSchema) } },
        },
      },
    }),
    validator('param', z.object({ featureName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/features',
    describeRoute({
      summary: 'Get all flags (SDK)',
      description:
        'Returns the SDK configuration for all feature flags that are available to the provided API key. Used by SDKs to configure local evaluation',
      operationId: 'getAllClientFeatures',
      tags: ['Client'],
      responses: {
        '200': {
          description: 'clientFeaturesSchema',
          content: { 'application/json': { schema: resolver(ClientFeaturesSchemaSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/metrics',
    describeRoute({
      tags: ['Client'],
      summary: 'Register client usage metrics',
      description:
        "Registers usage metrics. Stores information about how many times each flag was evaluated to enabled and disabled within a time frame. If provided, this operation will also store data on how many times each feature flag's variants were displayed to the end user.",
      operationId: 'registerClientMetrics',
      responses: {
        '202': { description: 'This response has no body.' },
        '204': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ClientMetricsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/metrics/bulk',
    describeRoute({
      tags: ['Unleash Edge'],
      summary: 'Send metrics in bulk',
      description:
        "This operation accepts batched metrics from any client. Metrics will be inserted into Unleash's metrics storage",
      operationId: 'clientBulkMetrics',
      responses: {
        '202': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '413': {
          description:
            'The request body is larger than what we accept. By default we only accept bodies of 100kB or less',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTooLarge'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You provided more data than we can handle. Unleash accepts at most X MB.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ContentTypeerror'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'We do not accept the content-type you provided (application/xml). Try using one of the content-types we do accept instead (application/json) and make sure the body is in the corresponding format.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', BulkMetricsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/register',
    describeRoute({
      tags: ['Client'],
      summary: 'Register a client SDK',
      description:
        'Register a client SDK with Unleash. SDKs call this endpoint on startup to tell Unleash about their existence. Used to track custom strategies in use as well as SDK versions.',
      operationId: 'registerClientApplication',
      responses: { '202': { description: 'This response has no body.' } },
    }),
    validator('json', ClientApplicationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/frontend',
    describeRoute({
      tags: ['Frontend API'],
      operationId: 'getFrontendFeatures',
      responses: {
        '200': {
          description: 'frontendApiFeaturesSchema',
          content: { 'application/json': { schema: resolver(FrontendApiFeaturesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      summary: 'Retrieve enabled feature flags for the provided context.',
      description:
        'This endpoint returns the list of feature flags that the frontend API evaluates to enabled for the given context. Context values are provided as query parameters. If the Frontend API is disabled 404 is returned.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/frontend',
    describeRoute({
      tags: ['Frontend API'],
      operationId: 'getFrontendApiFeaturesWithPost',
      responses: {
        '200': {
          description: 'frontendApiFeaturesSchema',
          content: { 'application/json': { schema: resolver(FrontendApiFeaturesSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      summary: 'Retrieve enabled feature flags for the provided context, using POST.',
      description:
        'This endpoint returns the list of feature flags that the frontend API evaluates to enabled for the given context, using POST. Context values are provided as a `context` property in the request body. If the Frontend API is disabled 404 is returned.',
    }),
    validator('json', FrontendApiFeaturesPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/frontend/client/metrics',
    describeRoute({
      tags: ['Frontend API'],
      summary: 'Register client usage metrics',
      description:
        "Registers usage metrics. Stores information about how many times each flag was evaluated to enabled and disabled within a time frame. If provided, this operation will also store data on how many times each feature flag's variants were displayed to the end user. If the Frontend API is disabled 404 is returned.",
      operationId: 'registerFrontendMetrics',
      responses: {
        '200': { description: 'This response has no body.' },
        '204': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ClientMetricsSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/frontend/client/register',
    describeRoute({
      tags: ['Frontend API'],
      summary: 'Register a client SDK',
      description:
        'This is for future use. Currently Frontend client registration is not supported. Returning 200 for clients that expect this status code. If the Frontend API is disabled 404 is returned.',
      operationId: 'registerFrontendClient',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['ValidationError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['AuthenticationRequired'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: [
                        'You must log in to use Unleash. Your request had no authorization header, so we could not authorize you. Try logging in at /auth/simple/login.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'The ID of the error instance',
                      examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description: 'The name of the error kind',
                      examples: ['NotFoundError'],
                    })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({
                      description: 'A description of what went wrong.',
                      examples: ['Could not find the addon with ID "12345".'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', FrontendApiClientSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
