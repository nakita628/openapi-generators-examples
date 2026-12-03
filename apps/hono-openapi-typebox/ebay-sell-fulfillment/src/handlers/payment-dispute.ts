import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptPaymentDisputeRequestSchema,
  AddEvidencePaymentDisputeRequestSchema,
  AddEvidencePaymentDisputeResponseSchema,
  ContestPaymentDisputeRequestSchema,
  FileEvidenceSchema,
  PaymentDisputeSchema,
  PaymentDisputeActivityHistorySchema,
  UpdateEvidencePaymentDisputeRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const paymentDisputeHandler = new Hono()
  .get(
    '/payment_dispute/:payment_dispute_id',
    describeRoute({
      description:
        'This method retrieves detailed information on a specific payment dispute. The payment dispute identifier is passed in as path parameter at the end of the call URI.<br><br>Below is a summary of the information that is retrieved:<ul><li>Current status of payment dispute</li><li>Amount of the payment dispute</li><li>Reason the payment dispute was opened</li><li>Order and line items associated with the payment dispute</li><li>Seller response options if an action is currently required on the payment dispute</li><li>Details on the results of the payment dispute if it has been closed</li><li>Details on any evidence that was provided by the seller to fight the payment dispute</li></ul>',
      operationId: 'getPaymentDispute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentDisputeSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': {
          description: 'Invalid Payment Dispute Id',
          'x-response-codes': {
            errors: {
              '33001': {
                category: 'REQUEST',
                description: 'Invalid Payment Dispute Id',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Get Payment Dispute Details',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/accept',
    describeRoute({
      description:
        'This method is used if the seller wishes to accept a payment dispute. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br>The <strong>revision</strong> field in the request payload is required, and the <strong>returnAddress</strong> field should be supplied if the seller is expecting the buyer to return the item. See the Request Payload section for more information on theste fields.',
      operationId: 'acceptPaymentDispute',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '33100': {
                category: 'REQUEST',
                description: 'Invalid input request',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '33011': {
                category: 'REQUEST',
                description:
                  'There was a change in payment dispute attributes. Please use get payment dispute api to get latest details.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Accept Payment Dispute',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    validator('json', toStandardSchemaV1(AcceptPaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/activity',
    describeRoute({
      description:
        'This method retrieve a log of activity for a payment dispute. The identifier of the payment dispute is passed in as a path parameter. The output includes a timestamp for each action of the payment dispute, from creation to resolution, and all steps in between.',
      operationId: 'getActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentDisputeActivityHistorySchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': {
          description: 'Invalid Payment Dispute Id',
          'x-response-codes': {
            errors: {
              '33001': {
                category: 'REQUEST',
                description: 'Invalid Payment Dispute Id',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Get Payment Dispute Activity',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/add_evidence',
    describeRoute({
      description:
        'This method is used by the seller to add one or more evidence files to address a payment dispute initiated by the buyer. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> All evidence files should be uploaded using <strong>addEvidence</strong> and <strong>updateEvidence</strong>  before the seller decides to contest the payment dispute. Once the seller has officially contested the dispute (using <strong>contestPaymentDispute</strong> or through My eBay), the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods can no longer be used. In the <strong>evidenceRequests</strong> array of the <strong>getPaymentDispute</strong> response, eBay prompts the seller with the type of evidence file(s) that will be needed to contest the payment dispute.</span><br><br>The file(s) to add are identified through the <strong>files</strong> array in the request payload.  Adding one or more new evidence files for a payment dispute triggers the creation of an evidence file, and the unique identifier for the new evidence file is automatically generated and returned in the <strong>evidenceId</strong> field of the <strong>addEvidence</strong> response payload upon a successful call.<br><br>The type of evidence being added should be specified in the <strong>evidenceType</strong> field. All files being added (if more than one) should correspond to this evidence type.<br><br>Upon a successful call, an <strong>evidenceId</strong> value is returned in the response. This indicates that a new evidence set has been created for the payment dispute, and this evidence set includes the evidence file(s) that were passed in to the <strong>fileId</strong> array. The <strong>evidenceId</strong> value will be needed if the seller wishes to add to the evidence set by using the <strong>updateEvidence</strong> method, or if they want to retrieve a specific evidence file within the evidence set by using the <strong>fetchEvidenceContent</strong> method.',
      operationId: 'addEvidence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddEvidencePaymentDisputeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '33003': {
                category: 'REQUEST',
                description: 'Invalid Evidence File Id',
                domain: 'API_FULFILLMENT',
              },
              '33007': {
                category: 'REQUEST',
                description: 'Invalid line items.',
                domain: 'API_FULFILLMENT',
              },
              '33008': {
                category: 'REQUEST',
                description: 'Invalid evidence type.',
                domain: 'API_FULFILLMENT',
              },
              '33009': {
                category: 'REQUEST',
                description: 'User did not echo back the evidence metadata correctly.',
                domain: 'API_FULFILLMENT',
              },
              '33103': {
                category: 'REQUEST',
                description: 'Exceed allowed file count',
                domain: 'API_FULFILLMENT',
              },
              '33104': {
                category: 'REQUEST',
                description: 'The combined size of attached files should be 1.5MB or less.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '33001': {
                category: 'REQUEST',
                description: 'Invalid Payment Dispute Id',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '33004': {
                category: 'REQUEST',
                description:
                  'Upload file for evidence is not permitted for given payment dispute state.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Add an Evidence File',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    validator('json', toStandardSchemaV1(AddEvidencePaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/contest',
    describeRoute({
      description:
        'This method is used if the seller wishes to contest a payment dispute initiated by the buyer. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> Before contesting a payment dispute, the seller must upload all supporting files using the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods. Once the seller has officially contested the dispute (using <strong>contestPaymentDispute</strong>), the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods can no longer be used. In the <strong>evidenceRequests</strong> array of the <strong>getPaymentDispute</strong> response, eBay prompts the seller with the type of supporting file(s) that will be needed to contest the payment dispute.</span><br><br>If a seller decides to contest a payment dispute, that seller should be prepared to provide supporting documents such as proof of delivery, proof of authentication, or other documents. The type of supporting documents that the seller will provide will depend on why the buyer filed the payment dispute.<br><br>The <strong>revision</strong> field in the request payload is required, and the <strong>returnAddress</strong> field should be supplied if the seller is expecting the buyer to return the item. See the Request Payload section for more information on these fields.',
      operationId: 'contestPaymentDispute',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '33100': {
                category: 'REQUEST',
                description: 'Invalid input request',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '33011': {
                category: 'REQUEST',
                description:
                  'There was a change in payment dispute attributes. Please use get payment dispute api to get latest details.',
                domain: 'API_FULFILLMENT',
              },
              '33101': {
                category: 'REQUEST',
                description: 'Invalid payment dispute state',
                domain: 'API_FULFILLMENT',
              },
              '33102': {
                category: 'REQUEST',
                description: 'No evidence available for contest',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Contest Payment Dispute',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ContestPaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/fetch_evidence_content',
    describeRoute({
      description:
        'This call retrieves a specific evidence file for a payment dispute. The following three identifying parameters are needed in the call URI:<ul><li><strong>payment_dispute_id</strong>: the identifier of the payment dispute. The identifier of each payment dispute is returned in the <strong>getPaymentDisputeSummaries</strong> response.</li><li><strong>evidence_id</strong>: the identifier of the evidential file set. The identifier of an evidential file set for a payment dispute is returned under the <strong>evidence</strong> array in the <strong>getPaymentDispute</strong> response.</li><li><strong>file_id</strong>: the identifier of an evidential file. This file must belong to the evidential file set identified through the <strong>evidence_id</strong> query parameter. The identifier of each evidential file is returned under the <strong>evidence.files</strong> array in the <strong>getPaymentDispute</strong> response.</li></ul><p>An actual binary file is returned if the call is successful. An error will occur if any of three identifiers are invalid.</p>',
      operationId: 'fetchEvidenceContent',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '33002': {
                category: 'REQUEST',
                description: 'Invalid Evidence Id',
                domain: 'API_FULFILLMENT',
              },
              '33003': {
                category: 'REQUEST',
                description: 'Invalid Evidence File Id',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': {
          description: 'Invalid Payment Dispute Id',
          'x-response-codes': {
            errors: {
              '33001': {
                category: 'REQUEST',
                description: 'Invalid Payment Dispute Id',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Get Payment Dispute Evidence File',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ evidence_id: Type.String(), file_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/update_evidence',
    describeRoute({
      description:
        'This method is used by the seller to update an existing evidence set for a payment dispute with one or more evidence files. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> All evidence files should be uploaded using <strong>addEvidence</strong> and <strong>updateEvidence</strong>  before the seller decides to contest the payment dispute. Once the seller has officially contested the dispute (using <strong>contestPaymentDispute</strong> or through My eBay), the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods can no longer be used. In the <strong>evidenceRequests</strong> array of the <strong>getPaymentDispute</strong> response, eBay prompts the seller with the type of evidence file(s) that will be needed to contest the payment dispute.</span><br><br>The unique identifier of the evidence set to update is specified through the <strong>evidenceId</strong> field, and the file(s) to add are identified through the <strong>files</strong> array in the request payload. The unique identifier for an evidence file is automatically generated and returned in the <strong>fileId</strong> field of the <strong>uploadEvidence</strong> response payload upon a successful call. Sellers must make sure to capture the <strong>fileId</strong> value for each evidence file that is uploaded with the <strong>uploadEvidence</strong> method.<br><br>The type of evidence being added should be specified in the <strong>evidenceType</strong> field.  All files being added (if more than one) should correspond to this evidence type.<br><br>Upon a successful call, an http status code of <code>204 Success</code> is returned. There is no response payload unless an error occurs. To verify that a new file is a part of the evidence set, the seller can use the <strong>fetchEvidenceContent</strong> method, passing in the proper <strong>evidenceId</strong> and <strong>fileId</strong> values.',
      operationId: 'updateEvidence',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '33003': {
                category: 'REQUEST',
                description: 'Invalid Evidence File Id',
                domain: 'API_FULFILLMENT',
              },
              '33007': {
                category: 'REQUEST',
                description: 'Invalid line items.',
                domain: 'API_FULFILLMENT',
              },
              '33008': {
                category: 'REQUEST',
                description: 'Invalid evidence type.',
                domain: 'API_FULFILLMENT',
              },
              '33009': {
                category: 'REQUEST',
                description: 'User did not echo back the evidence metadata correctly.',
                domain: 'API_FULFILLMENT',
              },
              '33010': {
                category: 'REQUEST',
                description: 'Evidence Id is invalid',
                domain: 'API_FULFILLMENT',
              },
              '33103': {
                category: 'REQUEST',
                description: 'Exceed allowed file count',
                domain: 'API_FULFILLMENT',
              },
              '33104': {
                category: 'REQUEST',
                description: 'The combined size of attached files should be 1.5MB or less.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '33001': {
                category: 'REQUEST',
                description: 'Invalid Payment Dispute Id',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '33004': {
                category: 'REQUEST',
                description:
                  'Upload file for evidence is not permitted for given payment dispute state.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Update evidence',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateEvidencePaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/upload_evidence_file',
    describeRoute({
      description:
        'This method is used to upload an evidence file for a contested payment dispute. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> The <strong>uploadEvidenceFile</strong> only uploads an encrypted, binary image file (using <strong>multipart/form-data</strong> HTTP request header), and does not have a JSON-based request payload.<br><br>Use \'file\' as the name of the key that you use to upload the image file. The upload will not be successful if a different key name is used.<br><br>The three image formats supported at this time are <strong>.JPEG</strong>, <strong>.JPG</strong>, and <strong>.PNG</strong>.</span><br><br>After the file is successfully uploaded, the seller will need to grab the <strong>fileId</strong> value in the response payload to add this file to a new evidence set using the <strong>addEvidence</strong> method, or to add this file to an existing evidence set using the <strong>updateEvidence</strong> method.',
      operationId: 'uploadEvidenceFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileEvidenceSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '33005': {
                category: 'REQUEST',
                description: 'File type is invalid.',
                domain: 'API_FULFILLMENT',
              },
              '33006': {
                category: 'REQUEST',
                description: 'File size should be 1.5 MB or less.',
                domain: 'API_FULFILLMENT',
              },
              '33106': {
                category: 'REQUEST',
                description:
                  'The file name should not be empty and should not exceed 255 characters.',
                domain: 'API_FULFILLMENT',
              },
              '33107': {
                category: 'REQUEST',
                description: 'Only one file can be uploaded per request.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '33001': {
                category: 'REQUEST',
                description: 'Invalid Payment Dispute Id',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '33004': {
                category: 'REQUEST',
                description:
                  'Upload file for evidence is not permitted for given payment dispute state.',
                domain: 'API_FULFILLMENT',
              },
              '33105': {
                category: 'REQUEST',
                description: 'You reached the maximum number of files you can upload.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '33000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_FULFILLMENT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
      summary: 'Upload an Evidence File',
      tags: ['payment_dispute'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_dispute_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
