import { t } from 'elysia'
import {
  ErrorsSegV2Schema,
  GlobalErrorResponseSchemaSchema,
  Metadata2Schema,
  SsoErrorResponseSchema,
} from './schemas'

export const TraitApiKeysErrors400ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitApiKeysErrors403ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitApiKeysErrors404ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitCancelScheduledSendsErrors400ResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        field: t.Optional(t.String()),
        help: t.Optional(t.Object({})),
        message: t.Optional(t.String()),
      }),
    ),
  ),
  id: t.Optional(t.String()),
})

export const TraitErrorResponse400ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitErrors400ResponseSchema = ErrorsSegV2Schema

export const TraitErrors404ResponseSchema = t.Void()

export const TraitErrors500ResponseSchema = t.Void()

export const TraitGlobalErrors401ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitGlobalErrors403ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitGlobalErrors404ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitGlobalErrors500ResponseSchema = t.Object({
  errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
})

export const TraitMailSendErrors400ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitMailSendErrors413ResponseSchema = GlobalErrorResponseSchemaSchema

export const TraitMakoErrorResponse400ResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
        field: t.Optional(
          t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
        ),
        message: t.String({ description: 'The error message.' }),
        parameter: t.Optional(t.String()),
      }),
    ),
  ),
})

export const TraitMakoErrorResponse401ResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
        field: t.Optional(
          t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
        ),
        message: t.String({ description: 'The error message.' }),
        parameter: t.Optional(t.String()),
      }),
    ),
  ),
})

export const TraitMakoErrorResponse403ResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
        field: t.Optional(
          t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
        ),
        message: t.String({ description: 'The error message.' }),
        parameter: t.Optional(t.String()),
      }),
    ),
  ),
})

export const TraitMakoErrorResponse404ResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
        field: t.Optional(
          t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
        ),
        message: t.String({ description: 'The error message.' }),
        parameter: t.Optional(t.String()),
      }),
    ),
  ),
})

export const TraitMakoErrorResponse500ResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        error_id: t.Optional(t.String({ description: 'The ID associated with the error.' })),
        field: t.Optional(
          t.Union([t.String({ description: 'The field that generated the error.' }), t.Null()]),
        ),
        message: t.String({ description: 'The error message.' }),
        parameter: t.Optional(t.String()),
      }),
    ),
  ),
})

export const TraitPagination200ResponseSchema = t.Object({ _metadata: t.Optional(Metadata2Schema) })

export const TraitSingleSignOnErrorsTrait400ResponseSchema = SsoErrorResponseSchema

export const TraitSingleSignOnErrorsTrait401ResponseSchema = SsoErrorResponseSchema

export const TraitSingleSignOnErrorsTrait403ResponseSchema = SsoErrorResponseSchema

export const TraitSingleSignOnErrorsTrait429ResponseSchema = SsoErrorResponseSchema

export const TraitSingleSignOnErrorsTrait500ResponseSchema = SsoErrorResponseSchema
