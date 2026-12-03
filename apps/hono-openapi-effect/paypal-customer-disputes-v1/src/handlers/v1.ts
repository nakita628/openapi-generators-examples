import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AcceptOfferSchema,
  AdjudicateSchema,
  DenyOfferSchema,
  DisputeSchema,
  DisputeSearchSchema,
  ErrorSchema,
  EscalateSchema,
  EscalateResponseSchema,
  MakeOfferSchema,
  PatchSchema,
  PatchRequestSchema,
  RequireEvidenceSchema,
  SubsequentActionSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/customer/disputes',
    describeRoute({
      summary: 'List disputes',
      description:
        'Lists disputes with a summary set of details, which shows the <code>dispute_id</code>, <code>reason</code>, <code>status</code>, <code>dispute_state</code>, <code>dispute_life_cycle_stage</code>, <code>dispute_channel</code>, <code>dispute_amount</code>, <code>create_time</code> and <code>update_time</code> fields.<br/><br/>To filter the disputes in the response, specify one or more optional query parameters. To limit the number of disputes in the response, specify the <code>page_size</code> query parameter.<br/><br/>To list multiple disputes, set these query parameters in the request:<ul><li><code>page_size=2</code></li><li><code>start_time</code> instead of <code>disputed_transaction_id</code></li></ul><br/>If the response contains more than two disputes, it lists two disputes and includes a HATEOAS link to the next page of results.',
      operationId: 'disputes.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP <code>200 OK</code> status code and a JSON response body that lists disputes with a full or summary set of details. Default is a summary set of details, which shows the <code>dispute_id</code>, <code>reason</code>, <code>status</code>, <code>dispute_amount</code>, <code>create_time</code>, and <code>update_time</code> fields for each dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisputeSearchSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-buyer'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-ebay'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-partner'] },
      ],
      tags: ['disputes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('Current date and time'))),
          disputed_transaction_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9A-Z_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_page_token: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9+\/=]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('The first page of data'))),
          dispute_state: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9A-Z_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          update_time_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          update_time_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customer/disputes/:id',
    describeRoute({
      summary: 'Show dispute details',
      description:
        "Shows details for a dispute, by ID.<blockquote><strong>Note:</strong> The fields that appear in the response depend on the access. For example, if the merchant requests shows dispute details, the customer's email ID does not appear.</blockquote>",
      operationId: 'disputes.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows dispute details.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DisputeSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-buyer'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-ebay'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/read-partner'] },
      ],
      tags: ['disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/customer/disputes/:id',
    describeRoute({
      summary: 'Partially update dispute',
      description:
        'Partially updates a dispute, by ID. Seller can update the `communication_detail` value or The partner can add the `partner action` information.',
      operationId: 'disputes.patch',
      responses: {
        '202': {
          description:
            'A successfully accepted request returns the HTTP `202 Accepted` status code and a JSON response body that includes a [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) to the ID of the request. The Clients can choose webhook option as well to receive dispute update notification.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] }],
      tags: ['disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PatchSchema)),
        ).annotate({
          description: 'An array of JSON patch objects to apply partial updates to resources.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-evidence',
    describeRoute({
      summary: 'Provide evidence',
      description:
        'Provides evidence for a dispute, by ID. A merchant can provide evidence for disputes with the <code>WAITING_FOR_SELLER_RESPONSE</code> status while customers can provide evidence for disputes with the <code>WAITING_FOR_BUYER_RESPONSE</code> status. Evidence can be a proof of delivery or proof of refund document or notes, which can include logs. A proof of delivery document includes a tracking number while a proof of refund document includes a refund ID. For other evidence type, notes and documents can be given. Evidences requested from you can be found by checking the type of evidence for the corresponding source under the evidence section of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response. The source will be <code>REQUESTED_FROM_SELLER</code> for evidences requested from the merchant while it will be <code>REQUESTED_FROM_BUYER</code> for evidences requested from the customer. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.<br/>To make this request, specify the evidence in the JSON request body and use the <code>provide-evidence</code> link in the <a href="/docs/api/reference/api-responses/#hateoas-links/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response. In case the link is not present in the response, you can\'t provide evidence for the dispute. For information about dispute reasons, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
      operationId: 'disputes.provide-evidence',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-partner'] },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'evidence-file': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'A file with evidence.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/appeal',
    describeRoute({
      summary: 'Appeal dispute',
      description:
        'Appeals a dispute, by ID. To appeal a dispute, use the <code>appeal</code> link in the <a href="/docs/api/reference/api-responses/#hateoas-links/">HATEOAS links</a> from the show dispute details response. If this link does not appear, you cannot appeal the dispute. Submit new evidence as a document or notes in the JSON request body. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.<br/>To make this request, specify the dispute ID in the URI and specify the evidence in the JSON request body. For information about dispute reasons, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#dispute-reasons">dispute reasons</a>.',
      operationId: 'disputes.appeal',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'evidence-file': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'A file with evidence.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/accept-claim',
    describeRoute({
      summary: 'Accept claim',
      description:
        'Accepts liability for a claim, by ID. When you accept liability for a claim, the dispute closes in the customer’s favor and PayPal automatically refunds money to the customer from the merchant\'s account. Allowed accept_claim_type values for the request is available in dispute details <a href="/docs/api/customer-disputes/v1/#definition-allowed_response_options">allowed response options</a> object.',
      operationId: 'disputes.accept-claim',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] }],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-claim-document': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'A file with evidence.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/adjudicate',
    describeRoute({
      summary: 'Settle dispute',
      description:
        '<blockquote><strong>Important:</strong> This method is for sandbox use only.</blockquote> Settles a dispute in either the customer\'s or merchant\'s favor. Merchants can make this call in the sandbox to complete end-to-end dispute resolution testing, which mimics the dispute resolution that PayPal agents normally complete. To make this call, the dispute <code>status</code> must be <code>UNDER_REVIEW</code> and <code>adjudicate</code> link  should be available in the <a href="/docs/api/customer-disputes/v1/#disputes_get!c=200&path=links&t=response/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response.',
      operationId: 'disputes.adjudicate',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdjudicateSchema)),
    validator('form', Schema.toStandardSchemaV1(AdjudicateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/require-evidence',
    describeRoute({
      summary: 'Update dispute status',
      description:
        '<blockquote><strong>Important:</strong> This method is for sandbox use only.</blockquote> Updates the status of a dispute, by ID, from <code>UNDER_REVIEW</code> to either:<ul><li><code>WAITING_FOR_BUYER_RESPONSE</code></li><li><code>WAITING_FOR_SELLER_RESPONSE</code></li></ul>This status change enables either the customer or merchant to submit evidence for the dispute. To make this call, the dispute <code>status</code> must be <code>UNDER_REVIEW</code> and <code>require-evidence</code> link  should be available in the <a href="/docs/api/customer-disputes/v1/#disputes_get!c=200&path=links&t=response/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response. Specify an <code>action</code> value in the JSON request body to indicate whether the status change enables the customer or merchant to submit evidence:<table><thead><tr align="left"><th>If <code>action</code> is</th><th>The <code>status</code> updates to</th></tr></thead><tbody><tr><td><code>BUYER_EVIDENCE</code></td><td> <code>WAITING_FOR_BUYER_RESPONSE</code></td></tr><tr><td><code>SELLER_EVIDENCE</code></td><td> <code>WAITING_FOR_SELLER_RESPONSE</code></td></tr></tbody></table>.',
      operationId: 'disputes.require-evidence',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RequireEvidenceSchema)),
    validator('form', Schema.toStandardSchemaV1(RequireEvidenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/escalate',
    describeRoute({
      summary: 'Escalate dispute to claim',
      description:
        'Escalates the dispute, by ID, to a PayPal claim. To make this call, the stage in the dispute lifecycle must be `INQUIRY`.',
      operationId: 'disputes.escalate',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EscalateResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EscalateSchema)),
    validator('form', Schema.toStandardSchemaV1(EscalateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/send-message',
    describeRoute({
      summary: 'Send message about dispute to other party',
      description:
        'Sends a message about a dispute, by ID, to the other party in the dispute. Merchants and customers can only send messages if the `dispute_life_cycle_stage` value is `INQUIRY`. For constraints and rules regarding documents that can be attached as part of the message, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>. To send a message, use the <code>send-message</code> link in the <a href="/docs/api/reference/api-responses/#hateoas-links/">HATEOAS links</a> of the <a href="/docs/api/customer-disputes/v1/#disputes_get">show dispute details</a> response and specify the message in the JSON request body. In case the link is not present in the response you can\'t send a message on the dispute.',
      operationId: 'disputes.send-message',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_document: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'A file that contains any additional info about the message posted.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/make-offer',
    describeRoute({
      summary: 'Make offer to resolve dispute',
      description:
        'Makes an offer to the other party to resolve a dispute, by ID. To make this call, the stage in the dispute lifecycle must be `INQUIRY`. If the customer accepts the offer, PayPal automatically makes a refund. Allowed offer_type values for the request is available in dispute details <a href="/docs/api/customer-disputes/v1/#definition-allowed_response_options">allowed response options</a> object.',
      operationId: 'disputes.make-offer',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] },
        { Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MakeOfferSchema)),
    validator('form', Schema.toStandardSchemaV1(MakeOfferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/accept-offer',
    describeRoute({
      summary: 'Accept offer to resolve dispute',
      description:
        'The customer accepts the offer from merchant to resolve a dispute, by ID. PayPal automatically refunds the amount proposed by merchant to the customer.',
      operationId: 'disputes.accept-offer',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '202': {
          description:
            'A successfully accepted request returns the HTTP `202 Accepted` status code and a JSON response body that includes a [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) to the ID of the request. The request returns `202 Accepted` status in case money movement for the offer is delayed due to some internal reasons.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] }],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptOfferSchema)),
    validator('form', Schema.toStandardSchemaV1(AcceptOfferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/deny-offer',
    describeRoute({
      summary: 'Deny offer to resolve dispute',
      description: 'Denies an offer that the merchant proposes for a dispute, by ID.',
      operationId: 'disputes.deny-offer',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/disputes/update-buyer'] }],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DenyOfferSchema)),
    validator('form', Schema.toStandardSchemaV1(DenyOfferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/acknowledge-return-item',
    describeRoute({
      summary: 'Acknowledge returned item',
      description:
        'Acknowledges that the customer returned an item for a dispute, by ID. A merchant can make this request for disputes with the `MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED` reason. Allowed acknowledgement_type values for the request is available in dispute details <a href="/docs/api/customer-disputes/v1/#definition-allowed_response_options">allowed response options</a> object. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.',
      operationId: 'disputes.acknowledge-return-item',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/disputes/update-seller'] }],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledgement_document: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'A file with evidence.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customer/disputes/:id/provide-supporting-info',
    describeRoute({
      summary: 'Provide supporting information for dispute',
      description:
        'Provides supporting information for a dispute, by ID. A merchant or buyer can make this request for disputes if they find the `provide-supporting-info` link in the HATEOAS links in the list disputes response. The party can provide the supporting information to PayPal to defend themselves only when the `dispute_life_cycle_stage` is `CHARGEBACK`, `PRE_ARBITRATION`, or `ARBITRATION`. They can provide a note that describes their part with details or upload any supporting documents to support their side. For constraints and rules regarding documents, see <a href="/docs/integration/direct/customer-disputes/integration-guide/#documents">documents</a>.<br/>To make this request, specify the dispute ID in the URI and specify the notes in the JSON request body. This method differs from the provide evidence method which supports only multipart request, where PayPal asks the concerned party for evidence.',
      operationId: 'disputes.provide-supporting-info',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that includes a link to the dispute.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubsequentActionSchema)),
            },
          },
        },
        '400': {
          description:
            'The request failed due to a validation error. The request returns the HTTP `400 Bad Request` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            'The request failed due to the dispute is not available. The request returns the HTTP `404 Not Found` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be completed. The request returns the HTTP `422 Unprocessable Entity` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'An internal server error occurred. The request returns the HTTP `500 Internal Server Error` status code.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/disputes/update-seller',
            'https://uri.paypal.com/services/disputes/update-buyer',
            'https://uri.paypal.com/services/disputes/update-partner',
          ],
        },
      ],
      tags: ['disputes-actions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'supporting document': Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'A file with evidence.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
