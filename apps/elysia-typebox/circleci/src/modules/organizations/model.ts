import { t, type UnwrapSchema } from 'elysia'

export const OrganizationsModel = {
  getOrganizationGroupsParams: t.Object({ org_id: t.String() }),
  getOrganizationGroupsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'page-token': t.Optional(t.String()),
  }),
  getOrganizationGroupsResponse403: t.Object(
    { message: t.Optional(t.String({ default: 'Permission denied.' })) },
    { additionalProperties: false },
  ),
  getOrganizationGroupsResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getOrganizationGroupsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  createOrganizationGroupParams: t.Object({ org_id: t.String() }),
  createOrganizationGroupBody: t.Object(
    {
      name: t.String({ description: 'Name of the group' }),
      description: t.Optional(t.String({ description: 'Description to describe the group' })),
    },
    { additionalProperties: false },
  ),
  createOrganizationGroupResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  createOrganizationGroupResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createOrganizationGroupResponse403: t.Object(
    { message: t.Optional(t.String({ default: 'Permission denied.' })) },
    { additionalProperties: false },
  ),
  createOrganizationGroupResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createOrganizationGroupResponse409: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createOrganizationGroupResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  getGroupParams: t.Object({ org_id: t.String(), group_id: t.String({ format: 'uuid' }) }),
  getGroupResponse403: t.Object(
    { message: t.Optional(t.String({ default: 'Permission denied.' })) },
    { additionalProperties: false },
  ),
  getGroupResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getGroupResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  deleteGroupParams: t.Object({ org_id: t.String(), group_id: t.String({ format: 'uuid' }) }),
  deleteGroupResponse200: t.Object(
    { message: t.Optional(t.String({ default: 'Group deleted.' })) },
    { additionalProperties: false },
  ),
  deleteGroupResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteGroupResponse403: t.Object(
    { message: t.Optional(t.String({ default: 'Permission denied.' })) },
    { additionalProperties: false },
  ),
  deleteGroupResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteGroupResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  createUsageExportParams: t.Object({ org_id: t.String() }),
  createUsageExportBody: t.Object(
    {
      start: t.Date({
        description:
          'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
      }),
      end: t.Date({
        description:
          'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
      }),
      shared_org_ids: t.Optional(
        t.Array(
          t.String({
            format: 'uuid',
            description:
              'Additional shared org IDs to to include data for in the generated usage export.',
          }),
        ),
      ),
    },
    { additionalProperties: false },
  ),
  createUsageExportResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  createUsageExportResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createUsageExportResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createUsageExportResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  createUsageExportResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  getUsageExportParams: t.Object({
    org_id: t.String(),
    usage_export_job_id: t.String({ format: 'uuid' }),
  }),
  getUsageExportResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  getUsageExportResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getUsageExportResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getUsageExportResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  getUsageExportResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
