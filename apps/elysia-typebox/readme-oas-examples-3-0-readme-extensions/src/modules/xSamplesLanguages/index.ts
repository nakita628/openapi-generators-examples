import { Elysia, t } from 'elysia'
import { XSamplesLanguagesModel } from './model'

export const xSamplesLanguages = new Elysia()
  .get('/x-samples-languages', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Designate code sample languages'],
      summary: 'Control available code sample languages the "x-readme.samples-languages" extension',
      description:
        'With an array of languages present in `x-readme.samples-languages` code samples will be generated for only those languages. If not present, it will default to: `curl`, `node`, `ruby`, `javascript`, and `python`.\n\nhttps://docs.readme.com/guides/docs/openapi-extensions#code-sample-languages',
      operationId: 'x-readme_samples-languages',
    },
  })
  .post('/x-samples-languages', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Designate code sample languages'],
      summary: 'Control available code sample languages the "x-samples-languages" extension',
      description:
        'With an array of languages present in `x-samples-languages` code samples will be generated for only those languages. If not present, it will default to: `curl`, `node`, `ruby`, `javascript`, and `python`.\n\n> If this is present alongside `x-readme.samples-languages` then the `x-readme.samples-languages` extension will take precedence over this extension.\n\nhttps://docs.readme.com/guides/docs/openapi-extensions#code-sample-languages',
      operationId: 'x-samples-languages',
    },
  })
