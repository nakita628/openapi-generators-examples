import { t, type UnwrapSchema } from 'elysia'

export const OrgModel = {
  GetOrgClaimsParams: t.Object({ orgID: t.String({ format: 'uuid' }) }),
  GetOrgClaimsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetOrgClaimsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetOrgClaimsResponse500: t.Object({ error: t.String({ example: 'internal server error' }) }),
  DeleteOrgClaimsParams: t.Object({ orgID: t.String({ format: 'uuid' }) }),
  DeleteOrgClaimsQuery: t.Object({ claims: t.String() }),
  DeleteOrgClaimsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  DeleteOrgClaimsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  DeleteOrgClaimsResponse500: t.Object({ error: t.String({ example: 'internal server error' }) }),
  PatchOrgClaimsParams: t.Object({ orgID: t.String({ format: 'uuid' }) }),
  PatchOrgClaimsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  PatchOrgClaimsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  PatchOrgClaimsResponse500: t.Object({ error: t.String({ example: 'internal server error' }) }),
  GetProjectClaimsParams: t.Object({
    orgID: t.String({ format: 'uuid' }),
    projectID: t.String({ format: 'uuid' }),
  }),
  GetProjectClaimsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  GetProjectClaimsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  GetProjectClaimsResponse500: t.Object({ error: t.String({ example: 'internal server error' }) }),
  DeleteProjectClaimsParams: t.Object({
    orgID: t.String({ format: 'uuid' }),
    projectID: t.String({ format: 'uuid' }),
  }),
  DeleteProjectClaimsQuery: t.Object({ claims: t.String() }),
  DeleteProjectClaimsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  DeleteProjectClaimsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  DeleteProjectClaimsResponse500: t.Object({
    error: t.String({ example: 'internal server error' }),
  }),
  PatchProjectClaimsParams: t.Object({
    orgID: t.String({ format: 'uuid' }),
    projectID: t.String({ format: 'uuid' }),
  }),
  PatchProjectClaimsResponse400: t.Object({
    error: t.String({ example: 'OwnerID: must be a valid UUID.' }),
  }),
  PatchProjectClaimsResponse403: t.Object({ error: t.String({ example: 'Forbidden' }) }),
  PatchProjectClaimsResponse500: t.Object({
    error: t.String({ example: 'internal server error' }),
  }),
} as const

export type OrgModel = { [k in keyof typeof OrgModel]: UnwrapSchema<(typeof OrgModel)[k]> }
