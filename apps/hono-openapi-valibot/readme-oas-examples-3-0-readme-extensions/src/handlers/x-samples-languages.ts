import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const xSamplesLanguagesHandler = new Hono()
  .get(
    '/x-samples-languages',
    describeRoute({
      operationId: 'x-readme_samples-languages',
      summary: 'Control available code sample languages the "x-readme.samples-languages" extension',
      description:
        'With an array of languages present in `x-readme.samples-languages` code samples will be generated for only those languages. If not present, it will default to: `curl`, `node`, `ruby`, `javascript`, and `python`.\n\nhttps://docs.readme.com/guides/docs/openapi-extensions#code-sample-languages',
      tags: ['Designate code sample languages'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/x-samples-languages',
    describeRoute({
      operationId: 'x-samples-languages',
      summary: 'Control available code sample languages the "x-samples-languages" extension',
      description:
        'With an array of languages present in `x-samples-languages` code samples will be generated for only those languages. If not present, it will default to: `curl`, `node`, `ruby`, `javascript`, and `python`.\n\n> If this is present alongside `x-readme.samples-languages` then the `x-readme.samples-languages` extension will take precedence over this extension.\n\nhttps://docs.readme.com/guides/docs/openapi-extensions#code-sample-languages',
      tags: ['Designate code sample languages'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
