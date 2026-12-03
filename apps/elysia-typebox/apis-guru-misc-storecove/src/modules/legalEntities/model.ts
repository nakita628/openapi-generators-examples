import { t, type UnwrapSchema } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'

export const LegalEntitiesModel = {
  create_legal_entityResponse422: t.Array(ErrorModelSchema),
  get_legal_entityParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_legal_entityParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  update_legal_entityParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  update_legal_entityResponse422: t.Array(ErrorModelSchema),
  create_additional_tax_identifierParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  create_additional_tax_identifierResponse422: t.Array(ErrorModelSchema),
  get_additional_tax_identifierParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_additional_tax_identifierParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  update_additional_tax_identifierParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  create_administrationParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  create_administrationResponse422: t.Array(ErrorModelSchema),
  get_administrationParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_administrationParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  update_administrationParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  create_peppol_identifierParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  create_peppol_identifierResponse422: t.Array(ErrorModelSchema),
  delete_peppol_identifierParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    superscheme: t.String(),
    scheme: t.String(),
    identifier: t.String(),
  }),
  receive_documenhtParams: t.Object({
    legal_entity_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  receive_documenhtResponse422: t.Array(ErrorModelSchema),
} as const

export type LegalEntitiesModel = {
  [k in keyof typeof LegalEntitiesModel]: UnwrapSchema<(typeof LegalEntitiesModel)[k]>
}
