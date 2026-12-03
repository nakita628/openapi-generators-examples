import { t, type UnwrapSchema } from 'elysia'
import { TemplateSchema, ZoneSchema } from '../../components/schemas'

export const TemplateModel = {
  getTemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateTemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateTemplateBody: t.Object({
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Template name' })),
    description: t.Optional(t.String({ maxLength: 255, description: 'Template Description' })),
  }),
  copyTemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  copyTemplateBody: t.Object({ 'target-zone': ZoneSchema }),
  deleteTemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listTemplatesQuery: t.Object({
    visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
    family: t.Optional(t.String()),
  }),
  listTemplatesResponse200: t.Object({ templates: t.Optional(t.Array(TemplateSchema)) }),
  registerTemplateBody: t.Object({
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({ description: 'Template with support for Application Consistent Snapshots' }),
    ),
    maintainer: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Template maintainer' }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Template description' })),
    'ssh-key-enabled': t.Boolean({ description: 'Enable SSH key-based login' }),
    name: t.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
    'default-user': t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Template default user' }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Template size',
      }),
    ),
    'password-enabled': t.Boolean({ description: 'Enable password-based login' }),
    build: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Template build' })),
    checksum: t.String({ minLength: 1, description: 'Template MD5 checksum' }),
    'boot-mode': t.Optional(
      t.UnionEnum(['legacy', 'uefi'], {
        description: 'Boot mode (default: legacy)',
        default: undefined,
      }),
    ),
    url: t.String({ minLength: 1, description: 'Template source URL' }),
    version: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Template version' }),
    ),
  }),
} as const

export type TemplateModel = {
  [k in keyof typeof TemplateModel]: UnwrapSchema<(typeof TemplateModel)[k]>
}
