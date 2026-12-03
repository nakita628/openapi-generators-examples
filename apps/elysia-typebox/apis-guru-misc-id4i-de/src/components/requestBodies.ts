import { t } from 'elysia'
import { ChangeRoleRequestSchema, ListOfId4nsSchema, OrganizationAddressSchema } from './schemas'

export const ChangeRoleRequestRequestBodySchema = ChangeRoleRequestSchema

export const ListOfId4nsRequestBodySchema = ListOfId4nsSchema

export const ListOfId4ns2RequestBodySchema = ListOfId4nsSchema

export const OrganizationAddressRequestBodySchema = OrganizationAddressSchema

export const CreateDocumentRequestBodySchema = t.Unknown()
