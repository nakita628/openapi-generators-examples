import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesCustomTemplateUpdatePayloadSchema,
} from '../components'

export const customTemplatesHandler = new Hono()
  .get(
    '/custom_templates',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Array(Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)])),
        edge: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_templates/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_templates/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CustomtemplatesCustomTemplateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_templates/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_templates/:id/file',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_templates/:id/git_fetch',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/file',
    tbValidator(
      'form',
      Type.Object({
        Title: Type.String({ description: 'Title of the template' }),
        Description: Type.String({ description: 'Description of the template' }),
        Note: Type.String({
          description: 'A note that will be displayed in the UI. Supports HTML content',
        }),
        Platform: Type.Union([Type.Literal(1), Type.Literal(2)], {
          description: "Platform associated to the template (1 - 'linux', 2 - 'windows')",
        }),
        Type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
          description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
        }),
        File: Type.String({ description: 'File' }),
        Logo: Type.Optional(Type.String({ description: "URL of the template's logo" })),
        Variables: Type.Optional(
          Type.String({ description: 'A json array of variables definitions' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/repository',
    tbValidator('json', CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/string',
    tbValidator('json', CustomtemplatesCustomTemplateFromFileContentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
