import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const documentHandler = new Hono()
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary: 'Retrieves a specific document from the BCLaws legislative repository (HTML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspectId: Schema.Literals([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (HTML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspectId: Schema.Literals([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
          searchString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary: 'Retrieves a specific document from the BCLaws legislative repository (XML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspectId: Schema.Literals([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (XML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aspectId: Schema.Literals([
            'complete',
            'corpreg',
            'bcgaz1',
            'bcgaz2',
            'oic',
            'psl',
            'ecb',
            'hscr',
            'arch_oic',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
          civixIndexId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('statreg')),
          ),
          civixDocumentId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('01009_01')),
          ),
          searchString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
