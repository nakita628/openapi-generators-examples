import {
  CreateOrganizationInterconnectionRequestSchema,
  InvitationInputSchema,
  PortAssignInputSchema,
  SSHKeyCreateInputSchema,
} from './schemas'

export const InterconnectionCreateInputRequestBodySchema =
  CreateOrganizationInterconnectionRequestSchema

export const InvitationInputRequestBodySchema = InvitationInputSchema

export const PortAssignInputRequestBodySchema = PortAssignInputSchema

export const SSHKeyCreateInputRequestBodySchema = SSHKeyCreateInputSchema
