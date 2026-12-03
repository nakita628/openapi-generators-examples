import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeValueSchema,
  DefaultPlacementAttributeMapSchema,
  DeviceTemplateMapSchema,
  TagValueSchema,
} from '../../components/schemas'

export const ProjectsModel = {
  AssociateDeviceWithPlacementParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
    placementName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
    deviceTemplateName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  AssociateDeviceWithPlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateDeviceWithPlacementBody: t.Object({
    deviceId: t.String({
      minLength: 1,
      maxLength: 32,
      description:
        'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
    }),
  }),
  DisassociateDeviceFromPlacementParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
    placementName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
    deviceTemplateName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DisassociateDeviceFromPlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPlacementsParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  ListPlacementsQuery: t.Object({
    nextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListPlacementsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePlacementParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  CreatePlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePlacementBody: t.Object({
    placementName: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the placement to be created.',
    }),
    attributes: t.Optional(
      t.Record(t.String(), AttributeValueSchema, {
        description:
          'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
      }),
    ),
  }),
  ListProjectsQuery: t.Object({
    nextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListProjectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProjectBody: t.Object({
    projectName: t.String({
      pattern: '^[0-9A-Za-z_-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the project to create.',
    }),
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 500,
        description: 'An optional description for the project.',
      }),
    ),
    placementTemplate: t.Optional(
      t.Object(
        {
          defaultAttributes: t.Optional(
            t.Intersect([DefaultPlacementAttributeMapSchema, t.Unknown()]),
          ),
          deviceTemplates: t.Optional(t.Intersect([DeviceTemplateMapSchema, t.Unknown()])),
        },
        { description: 'An object defining the template for a placement.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
      }),
    ),
  }),
  DescribePlacementParams: t.Object({
    placementName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DescribePlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePlacementParams: t.Object({
    placementName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  UpdatePlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePlacementBody: t.Object({
    attributes: t.Optional(
      t.Record(t.String(), AttributeValueSchema, {
        description:
          'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
      }),
    ),
  }),
  DeletePlacementParams: t.Object({
    placementName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DeletePlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeProjectParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DescribeProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProjectParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  UpdateProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProjectBody: t.Object({
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 500,
        description: 'An optional user-defined description for the project.',
      }),
    ),
    placementTemplate: t.Optional(
      t.Object(
        {
          defaultAttributes: t.Optional(
            t.Intersect([DefaultPlacementAttributeMapSchema, t.Unknown()]),
          ),
          deviceTemplates: t.Optional(t.Intersect([DeviceTemplateMapSchema, t.Unknown()])),
        },
        { description: 'An object defining the template for a placement.' },
      ),
    ),
  }),
  DeleteProjectParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DeleteProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDevicesInPlacementParams: t.Object({
    projectName: t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
    placementName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  GetDevicesInPlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
