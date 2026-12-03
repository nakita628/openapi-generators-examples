import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateContentImportSourceRequestSchema,
  CreateExternalPageRequestSchema,
  IntercomVersionSchema,
  UpdateContentImportSourceRequestSchema,
  UpdateExternalPageRequestSchema,
} from '../components'

export const aiHandler = new Hono()
  .get(
    '/ai/content_import_sources',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/content_import_sources',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/content_import_sources/:source_id',
    tbValidator('param', Type.Object({ source_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/content_import_sources/:source_id',
    tbValidator('param', Type.Object({ source_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateContentImportSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/content_import_sources/:source_id',
    tbValidator('param', Type.Object({ source_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 150,
              () => 'must be <= 150',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', CreateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/external_pages/:page_id',
    tbValidator('param', Type.Object({ page_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai/external_pages/:page_id',
    tbValidator('param', Type.Object({ page_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', UpdateExternalPageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:page_id',
    tbValidator('param', Type.Object({ page_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/external_pages/:external_page_id/tags',
    tbValidator('param', Type.Object({ external_page_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({
          description: 'The unique identifier of the tag to apply, as given by Intercom.',
          examples: ['7522907'],
        }),
        admin_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
              examples: ['1234'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/external_pages/:external_page_id/tags/:id',
    tbValidator('param', Type.Object({ external_page_id: Type.String(), id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
