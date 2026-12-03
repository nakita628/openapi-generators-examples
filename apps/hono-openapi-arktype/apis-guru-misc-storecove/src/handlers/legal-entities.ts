import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AdditionalTaxIdentifierSchema,
  AdditionalTaxIdentifierCreateSchema,
  AdditionalTaxIdentifierUpdateSchema,
  AdministrationSchema,
  AdministrationCreateSchema,
  AdministrationUpdateSchema,
  ErrorModelSchema,
  LegalEntitySchema,
  LegalEntityCreateSchema,
  LegalEntityUpdateSchema,
  PeppolIdentifierSchema,
  PeppolIdentifierCreateSchema,
  ReceivedDocumentSchema,
  ReceivedDocumentCreateSchema,
} from '../components'

export const legalEntitiesHandler = new Hono()
  .post(
    '/legal_entities',
    describeRoute({
      description: 'Create a new LegalEntity.',
      operationId: 'create_legal_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LegalEntitySchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': {
          content: { 'application/json': { schema: resolver(type(ErrorModelSchema).array()) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Create a new LegalEntity',
      tags: ['LegalEntities'],
    }),
    validator('json', LegalEntityCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:id',
    describeRoute({
      description: 'Get a specific LegalEntity.',
      operationId: 'get_legal_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LegalEntitySchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get LegalEntity',
      tags: ['LegalEntities'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:id',
    describeRoute({
      description: 'Delete a specific LegalEntity.',
      operationId: 'delete_legal_entity',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete LegalEntity',
      tags: ['LegalEntities'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:id',
    describeRoute({
      description: 'Update a specific LegalEntity.',
      operationId: 'update_legal_entity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LegalEntitySchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '422': {
          content: { 'application/json': { schema: resolver(type(ErrorModelSchema).array()) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Update LegalEntity',
      tags: ['LegalEntities'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', LegalEntityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers',
    describeRoute({
      description:
        "Create a new AdditionalTaxIdentifier. An AdditionalTaxIdentifier is a seconday tax identifier that is used inside the EU when sending invoices to consumers. In that case, the VAT of the receiving country is used and if the sender has a local VAT identifier, that is used to identifiy the sender, instead of the sender's origin country VAT number. To use these identifiers, use the invoice.consumerTaxMode = true property.",
      operationId: 'create_additional_tax_identifier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdditionalTaxIdentifierSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '422': {
          content: { 'application/json': { schema: resolver(type(ErrorModelSchema).array()) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Create a new AdditionalTaxIdentifier',
      tags: ['AdditionalTaxIdentifiers'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', AdditionalTaxIdentifierCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    describeRoute({
      description: 'Get an AdditionalTaxIdentifier',
      operationId: 'get_additional_tax_identifier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdditionalTaxIdentifierSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get AdditionalTaxIdentifier',
      tags: ['AdditionalTaxIdentifiers'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    describeRoute({
      description: 'Delete an AdditionalTaxIdentifier',
      operationId: 'delete_additional_tax_identifier',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete AdditionalTaxIdentifier',
      tags: ['AdditionalTaxIdentifiers'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    describeRoute({
      description: 'Update an AdditionalTaxIdentifier',
      operationId: 'update_additional_tax_identifier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdditionalTaxIdentifierSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Update AdditionalTaxIdentifier',
      tags: ['AdditionalTaxIdentifiers'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', AdditionalTaxIdentifierUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/administrations',
    describeRoute({
      description:
        'Deprecated. Create a new Administration. An Administration is an email destination for purchase invoices.',
      operationId: 'create_administration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdministrationSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '422': {
          content: { 'application/json': { schema: resolver(type(ErrorModelSchema).array()) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Create a new Administration',
      tags: ['Administrations'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', AdministrationCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/administrations/:id',
    describeRoute({
      description: 'Deprecated. Get an Administration',
      operationId: 'get_administration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdministrationSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Administration',
      tags: ['Administrations'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/administrations/:id',
    describeRoute({
      description: 'Deprecated. Delete an Administration',
      operationId: 'delete_administration',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete Administration',
      tags: ['Administrations'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/administrations/:id',
    describeRoute({
      description: 'Deprecated. Update an Administration',
      operationId: 'update_administration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdministrationSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Update Administration',
      tags: ['Administrations'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', AdministrationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/peppol_identifiers',
    describeRoute({
      description:
        'Create a brand new new PeppolIdentifier. For <<_sg_singapore>>, special rules apply.',
      operationId: 'create_peppol_identifier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeppolIdentifierSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '422': {
          content: { 'application/json': { schema: resolver(type(ErrorModelSchema).array()) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Create a new PeppolIdentifier',
      tags: ['PeppolIdentifiers'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', PeppolIdentifierCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/peppol_identifiers/:superscheme/:scheme/:identifier',
    describeRoute({
      description: 'Delete a PeppolIdentifier.',
      operationId: 'delete_peppol_identifier',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete PeppolIdentifier',
      tags: ['PeppolIdentifiers'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        superscheme: 'string',
        scheme: 'string',
        identifier: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/received_documents',
    describeRoute({
      description: 'DEPRECATED - use new path /received_documents. Receive a new Document.',
      operationId: 'receive_documenht',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReceivedDocumentSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '422': {
          content: { 'application/json': { schema: resolver(type(ErrorModelSchema).array()) } },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Receive a new Document',
      tags: ['ReceivedDocuments'],
    }),
    validator(
      'param',
      type({
        legal_entity_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ReceivedDocumentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
