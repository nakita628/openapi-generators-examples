import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSwbexternalserviceListaccountassignmentcreationstatusModel = {
  ListAccountAssignmentCreationStatusQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAccountAssignmentCreationStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SWBExternalService.ListAccountAssignmentCreationStatus'),
  }),
} as const

export type XAmzTargetSwbexternalserviceListaccountassignmentcreationstatusModel = {
  [
    k in keyof typeof XAmzTargetSwbexternalserviceListaccountassignmentcreationstatusModel
  ]: UnwrapSchema<(typeof XAmzTargetSwbexternalserviceListaccountassignmentcreationstatusModel)[k]>
}
