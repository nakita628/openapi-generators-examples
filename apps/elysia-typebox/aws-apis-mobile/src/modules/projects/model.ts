import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  ListProjectsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: ' Maximum number of records to list in a single response. ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
      }),
    ),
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
  CreateProjectQuery: t.Object({
    name: t.Optional(t.String({ description: ' Name of the project. ' })),
    region: t.Optional(
      t.String({
        description:
          ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
      }),
    ),
    snapshotId: t.Optional(
      t.String({
        description:
          ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
      }),
    ),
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
    contents: t.Optional(t.String({ description: ' Binary file data. ' })),
  }),
  DeleteProjectParams: t.Object({
    projectId: t.String({ description: ' Unique project identifier. ' }),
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
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
