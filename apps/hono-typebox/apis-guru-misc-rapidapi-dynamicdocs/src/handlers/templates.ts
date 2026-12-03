import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const templatesHandler = new Hono().post(
  '/templates/:template-token/compile',
  tbValidator(
    'param',
    Type.Object({ 'template-token': Type.String({ examples: ['7a582350acb835ed'] }) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      'doc-url-expires-in': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'latex-compiler': Type.Optional(
        Type.Union([Type.Literal('pdflatex'), Type.Literal('lualatex')]),
      ),
      'latex-runs ': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 3,
            () => 'must be <= 3',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'main-file-name': Type.Optional(Type.String({ examples: ['inputFile.tex'] })),
      'doc-file-name': Type.Optional(Type.String({ examples: ['brilliantDocument'] })),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(
        Type.String({ examples: ['application/json'], default: 'application/json' }),
      ),
    }),
  ),
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
