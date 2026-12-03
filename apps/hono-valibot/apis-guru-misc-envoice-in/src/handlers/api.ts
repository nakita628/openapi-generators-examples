import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AdditionalClientEmailApiModelSchema,
  ChangeOrderStatusApiModelSchema,
  ChangeStatusApiModelSchema,
  ClientCreateApiModelSchema,
  ClientDeleteApiModelSchema,
  ClientUpdateApiModelSchema,
  EstimationChangeStatusApiModelSchema,
  EstimationCreateApiModelSchema,
  EstimationDeleteApiModelSchema,
  EstimationGatewayApiModelSchema,
  EstimationUpdateApiModelSchema,
  InvoiceSchema,
  InvoiceCategoryCreateApiModelSchema,
  InvoiceCategoryDeleteApiModelSchema,
  InvoiceCategoryUpdateApiModelSchema,
  InvoiceCreateApiModelSchema,
  InvoiceDeleteApiModelSchema,
  InvoiceGatewayApiModelSchema,
  InvoiceUpdateApiModelSchema,
  OrderCreateApiModelSchema,
  OrderDeleteApiModelSchema,
  OrderShippingDetailsApiModelSchema,
  PaymentLinkSchema,
  ProductCreateApiModelSchema,
  ProductDeleteApiModelSchema,
  ProductGatewayApiModelSchema,
  ProductUpdateApiModelSchema,
  SendEstimationToClientApiModelSchema,
  SendInvoiceToAccountantApiModelSchema,
  SendInvoiceToClientApiModelSchema,
  TaxCreateApiModelSchema,
  TaxDeleteApiModelSchema,
  TaxUpdateApiModelSchema,
  WorkTypeCreateApiModelSchema,
  WorkTypeDeleteApiModelSchema,
  WorkTypeUpdateApiModelSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/client/all',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/candelete',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ClientDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of client to be deleted'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/details',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ClientCreateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AdditionalEmails: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AdditionalClientEmailApiModelSchema),
            ),
            v.description('Client additional emails contact for CC'),
          ),
          Address: v.pipe(v.string(), v.description('Client business address')),
          ClientCountryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicates the country where the clients is from'),
          ),
          ClientCurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicates the default system currency used by the user for the client'),
          ),
          CompanyRegistrationNumber: v.pipe(
            v.string(),
            v.description("Client's Company Registration Number"),
          ),
          DefaultDueDateInDays: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Client custom payment terms'),
          ),
          Email: v.pipe(v.string(), v.description('Client email')),
          Name: v.pipe(v.string(), v.description('Name of the client')),
          PhoneNumber: v.pipe(v.string(), v.description('Client phone numer')),
          UiLanguageId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Hold a value of the language in which the invoice will be sent'),
          ),
          Vat: v.pipe(v.string(), v.description("Client's VAT number")),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/update',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ClientUpdateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AdditionalEmails: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AdditionalClientEmailApiModelSchema),
            ),
            v.description('Client additional emails contact for CC'),
          ),
          Address: v.pipe(v.string(), v.description('Client business address')),
          ClientCountryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicates the country where the clients is from'),
          ),
          ClientCurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicates the default system currency used by the user for the client'),
          ),
          CompanyRegistrationNumber: v.pipe(
            v.string(),
            v.description("Client's Company Registration Number"),
          ),
          DefaultDueDateInDays: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Client custom payment terms'),
          ),
          Email: v.pipe(v.string(), v.description('Client email')),
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Entity id'),
          ),
          Name: v.pipe(v.string(), v.description('Name of the client')),
          PhoneNumber: v.pipe(v.string(), v.description('Client phone numer')),
          UiLanguageId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Hold a value of the language in which the invoice will be sent'),
          ),
          Vat: v.pipe(v.string(), v.description("Client's VAT number")),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          'queryOptions.page': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'queryOptions.pageSize': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/changestatus',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationChangeStatusApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Estimation Id'),
          ),
          Status: v.pipe(
            v.picklist(['Draft', 'Accepted', 'Rejected']),
            v.description('New status of the estimation'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/convert',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    sValidator(
      'form',
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of estimation to be deleted'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/details',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationCreateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Link: v.pipe(v.string(), v.description('Link to the file')),
                    ObfuscatedFileName: v.pipe(
                      v.string(),
                      v.description('Hashed file name to avoid url wildguessing'),
                    ),
                    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                    Size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('File size number in bytes'),
                    ),
                    Type: v.pipe(
                      v.picklist(['External', 'Uploaded']),
                      v.description('Type of the link (Attached or external)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of estimation attachments'),
          ),
          ClientId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The client to whom this estimation is assigned'),
          ),
          ClonedFromId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicate from which estimation this estimation has been cloned from'),
          ),
          CurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the currency for the estimation amounts'),
          ),
          ExpiresOn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the estimation will be proclamed as due'),
          ),
          IssuedOn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the estimation was issued'),
          ),
          Items: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Cost: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Amount per unit'),
                    ),
                    Description: v.pipe(
                      v.string(),
                      v.description('Additional description attached to the estimation item'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage for the overall amount'),
                    ),
                    Quantity: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Quantity in total used for the work type'),
                    ),
                    TaxId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Tax applied on the item'),
                    ),
                    TaxPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Task percentage. Ex: 18%'),
                    ),
                    WorkTypeId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Work type (Name of the service)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of estimation items'),
          ),
          Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
          Number: v.pipe(v.string(), v.description('Unique estimation number')),
          PaymentGateways: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EstimationGatewayApiModelSchema),
            ),
            v.description('List of enabled payment gateways for this estimation'),
          ),
          PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
          Status: v.pipe(
            v.picklist(['Draft', 'Accepted', 'Rejected']),
            v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
          ),
          Terms: v.pipe(v.string(), v.description('Terms of agreement')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/sendtoclient',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', SendEstimationToClientApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AttachPdf: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Should attach pdf file'),
          ),
          EstimationId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the estimation'),
          ),
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the estimation'),
          ),
          Message: v.pipe(v.string(), v.description('Message to be embedded in the email')),
          SendToSelf: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Should email copy be send to self'),
          ),
          Subject: v.pipe(v.string(), v.description('Subject for the email')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/status',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/update',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationUpdateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Id of estimation attachment'),
                    ),
                    Link: v.pipe(v.string(), v.description('Link to the file')),
                    ObfuscatedFileName: v.pipe(
                      v.string(),
                      v.description('Hashed file name to avoid url wildguessing'),
                    ),
                    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                    Size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('File size number in bytes'),
                    ),
                    Type: v.pipe(
                      v.picklist(['External', 'Uploaded']),
                      v.description('Type of the link (Attached or external)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of estimation attachments'),
          ),
          ClientId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The client to whom this estimation is assigned'),
          ),
          ClonedFromId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicate from which estimation this estimation has been cloned from'),
          ),
          CurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the currency for the estimation amounts'),
          ),
          ExpiresOn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the estimation will be proclamed as due'),
          ),
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('estimation id'),
          ),
          IssuedOn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the estimation was issued'),
          ),
          Items: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Cost: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Amount per unit'),
                    ),
                    Description: v.pipe(
                      v.string(),
                      v.description('Additional description attached to the estimation item'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage for the overall amount'),
                    ),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Id of estimation item'),
                    ),
                    Quantity: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Quantity in total used for the work type'),
                    ),
                    TaxId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Tax applied on the item'),
                    ),
                    TaxPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Task percentage. Ex: 18%'),
                    ),
                    WorkTypeId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Work type (Name of the service)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of estimation items'),
          ),
          Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
          Number: v.pipe(v.string(), v.description('Unique estimation number')),
          PaymentGateways: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EstimationGatewayApiModelSchema),
            ),
            v.description('List of enabled payment gateways for this estimation'),
          ),
          PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
          Status: v.pipe(
            v.picklist(['Draft', 'Accepted', 'Rejected']),
            v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
          ),
          Terms: v.pipe(v.string(), v.description('Terms of agreement')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/uri',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/countries',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/currencies',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/dateformats',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/uilanguages',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          'queryOptions.page': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'queryOptions.pageSize': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/allcategories',
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/changestatus',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ChangeStatusApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Invoice Id'),
          ),
          Status: v.pipe(
            v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
            v.description('New status of the invoice'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of invoice to be deleted'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/deletecategory',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceCategoryDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/details',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceCreateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Link: v.pipe(v.string(), v.description('Link to the file')),
                    ObfuscatedFileName: v.pipe(
                      v.string(),
                      v.description('Hashed file name to avoid url wildguessing'),
                    ),
                    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                    Size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('File size number in bytes'),
                    ),
                    Type: v.pipe(
                      v.picklist(['External', 'Uploaded']),
                      v.description('Type of the link (Attached or external)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of invoice attachments'),
          ),
          ClientId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The client to whom this invoice is assigned'),
          ),
          ClonedFromId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicate from which invoice this invoice has been cloned from'),
          ),
          CurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the currency for the invoice amounts'),
          ),
          Duedate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the invoice will be proclamed as due'),
          ),
          InvoiceCategoryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Hold the id of the invoice category'),
          ),
          IssuedOn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the invoice was issued'),
          ),
          Items: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Cost: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Amount per unit'),
                    ),
                    Description: v.pipe(
                      v.string(),
                      v.description('Additional description attached to the invoice item'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage for the overall amount'),
                    ),
                    Quantity: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Quantity in total used for the work type'),
                    ),
                    TaxId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Tax applied on the item'),
                    ),
                    TaxPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Task percentage. Ex: 18%'),
                    ),
                    WorkTypeId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Work type (Name of the service)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of invoice items'),
          ),
          Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
          Number: v.pipe(v.string(), v.description('Unique invoice number')),
          PaymentGateways: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(InvoiceGatewayApiModelSchema),
            ),
            v.description('List of enabled payment gateways for this invoice'),
          ),
          PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
          RecurringProfile: v.pipe(
            v.partial(
              v.object({
                DayOfMonth: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Day of month when the recurrance should happen'),
                ),
                DayOfWeek: v.pipe(
                  v.picklist([
                    'Sunday',
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                  ]),
                  v.description('Day when the recurrance should happen'),
                ),
                DueDateInDays: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'Total number of days for the client to pay the invoice after issuing it',
                  ),
                ),
                EndOfRecurrance: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Indcate the date when the recurrance should stop'),
                ),
                Month: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Month when the recurrance should happen'),
                ),
                RecurrancePattern: v.pipe(
                  v.picklist(['Daily', 'Weekly', 'Monthly', 'Yearly']),
                  v.description('How often the recurrance occurs'),
                ),
                RecurranceValue: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
                  ),
                ),
                StartOfRecurrance: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Indcate the date when the recurrance has started'),
                ),
                Status: v.pipe(
                  v.picklist(['Pending', 'Active', 'Cancelled', 'Finished']),
                  v.description('The status of the recurrance'),
                ),
                Title: v.pipe(
                  v.string(),
                  v.description(
                    'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
                  ),
                ),
              }),
            ),
            v.description('Definition of invoice recurring profile'),
          ),
          RecurringProfileId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Hold the id of the recurring profile'),
          ),
          ShouldSendReminders: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Should send email reminders to client?'),
          ),
          Status: v.pipe(
            v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
            v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
          ),
          Terms: v.pipe(v.string(), v.description('Terms of agreement')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/newcategory',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceCategoryCreateApiModelSchema),
    sValidator('form', InvoiceCategoryCreateApiModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/pdf',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        signedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/sendtoaccountant',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', SendInvoiceToAccountantApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the invoice'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/sendtoclient',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', SendInvoiceToClientApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AttachPdf: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Should attach pdf file'),
          ),
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the invoice'),
          ),
          InvoiceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the invoice'),
          ),
          Message: v.pipe(v.string(), v.description('Message to be embedded in the email')),
          SendToSelf: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Should email copy be send to self'),
          ),
          Subject: v.pipe(v.string(), v.description('Subject for the email')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/status',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/update',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceUpdateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Id of invoice attachment'),
                    ),
                    Link: v.pipe(v.string(), v.description('Link to the file')),
                    ObfuscatedFileName: v.pipe(
                      v.string(),
                      v.description('Hashed file name to avoid url wildguessing'),
                    ),
                    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                    Size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('File size number in bytes'),
                    ),
                    Type: v.pipe(
                      v.picklist(['External', 'Uploaded']),
                      v.description('Type of the link (Attached or external)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of invoice attachments'),
          ),
          ClientId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The client to whom this invoice is assigned'),
          ),
          ClonedFromId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Indicate from which invoice this invoice has been cloned from'),
          ),
          CurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of the currency for the invoice amounts'),
          ),
          Duedate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the invoice will be proclamed as due'),
          ),
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Invoice id'),
          ),
          InvoiceCategoryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Hold the id of the invoice category'),
          ),
          IssuedOn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Indicates when the invoice was issued'),
          ),
          Items: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Cost: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Amount per unit'),
                    ),
                    Description: v.pipe(
                      v.string(),
                      v.description('Additional description attached to the invoice item'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage for the overall amount'),
                    ),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Id of invoice item'),
                    ),
                    Quantity: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Quantity in total used for the work type'),
                    ),
                    TaxId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Tax applied on the item'),
                    ),
                    TaxPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Task percentage. Ex: 18%'),
                    ),
                    WorkTypeId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Work type (Name of the service)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of invoice items'),
          ),
          Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
          Number: v.pipe(v.string(), v.description('Unique invoice number')),
          PaymentGateways: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(InvoiceGatewayApiModelSchema),
            ),
            v.description('List of enabled payment gateways for this invoice'),
          ),
          PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
          RecurringProfile: v.pipe(
            v.partial(
              v.object({
                DayOfMonth: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Day of month when the recurrance should happen'),
                ),
                DayOfWeek: v.pipe(
                  v.picklist([
                    'Sunday',
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                  ]),
                  v.description('Day when the recurrance should happen'),
                ),
                DueDateInDays: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'Total number of days for the client to pay the invoice after issuing it',
                  ),
                ),
                EndOfRecurrance: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Indcate the date when the recurrance should stop'),
                ),
                Month: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Month when the recurrance should happen'),
                ),
                RecurrancePattern: v.pipe(
                  v.picklist(['Daily', 'Weekly', 'Monthly', 'Yearly']),
                  v.description('How often the recurrance occurs'),
                ),
                RecurranceValue: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description(
                    'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
                  ),
                ),
                StartOfRecurrance: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Indcate the date when the recurrance has started'),
                ),
                Status: v.pipe(
                  v.picklist(['Pending', 'Active', 'Cancelled', 'Finished']),
                  v.description('The status of the recurrance'),
                ),
                Title: v.pipe(
                  v.string(),
                  v.description(
                    'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
                  ),
                ),
              }),
            ),
            v.description('Definition of invoice recurring profile'),
          ),
          RecurringProfileId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Hold the id of the recurring profile'),
          ),
          ShouldSendReminders: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Should send email reminders to client?'),
          ),
          Status: v.pipe(
            v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
            v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
          ),
          Terms: v.pipe(v.string(), v.description('Terms of agreement')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/updatecategory',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceCategoryUpdateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Entity id'),
          ),
          Name: v.pipe(v.string(), v.description('Category name')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/uri',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/order/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          'queryOptions.page': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'queryOptions.pageSize': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/changeshippingdetails',
    sValidator(
      'query',
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', OrderShippingDetailsApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Address: v.pipe(v.string(), v.description('Client street and number')),
          CountryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Client country id'),
          ),
          Email: v.pipe(v.string(), v.description('Client email')),
          Name: v.pipe(v.string(), v.description('Client name')),
          PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/changestatus',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ChangeOrderStatusApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Order Id'),
          ),
          Reason: v.pipe(v.string(), v.description('Reason for status change')),
          Status: v.pipe(
            v.picklist([
              'PendingPayment',
              'Processing',
              'Shipped',
              'Completed',
              'OnHold',
              'Cancelled',
              'Refunded',
              'Failed',
            ]),
            v.description('New status of the order'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', OrderDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of order to be deleted'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/order/details',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', OrderCreateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
          Attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Link: v.pipe(v.string(), v.description('Link to the file')),
                    ObfuscatedFileName: v.pipe(
                      v.string(),
                      v.description('Hashed file name to avoid url wildguessing'),
                    ),
                    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                    Size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('File size number in bytes'),
                    ),
                    Type: v.pipe(
                      v.picklist(['External', 'Uploaded']),
                      v.description('Type of the link (Attached or external)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of Order attachments'),
          ),
          CouponCode: v.pipe(
            v.string(),
            v.description('Coupon to apply in order to get the discount'),
          ),
          CurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Foreign key Currency'),
          ),
          Description: v.pipe(v.string(), v.description('Product description')),
          DiscountAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Discount amount'),
          ),
          Items: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Cost: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Work item cost'),
                    ),
                    Description: v.pipe(v.string(), v.description('General description')),
                    ProductItemId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Foreign key product item id'),
                    ),
                    Quantity: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Work item quantity'),
                    ),
                    ReferenceId: v.pipe(v.string(), v.description('Order SKU')),
                    SubTotalAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Subtotal amount of product'),
                    ),
                    TaxAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Tax amount'),
                    ),
                    TaxId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Foreign key Tax id'),
                    ),
                    TaxPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Tax percentage'),
                    ),
                    TotalAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Total amount of product'),
                    ),
                    WorkTypeId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Foreign key work type id'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of Order items'),
          ),
          Name: v.pipe(v.string(), v.description('Product alias')),
          Note: v.pipe(v.string(), v.description('Customer note to seller')),
          OrderBillingDetails: v.partial(
            v.object({
              Address: v.pipe(v.string(), v.description('Client street and number')),
              CountryId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description('Client country id'),
              ),
              Email: v.pipe(v.string(), v.description('Client email')),
              Name: v.pipe(v.string(), v.description('Client name')),
              PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
            }),
          ),
          OrderShippingDetails: v.partial(
            v.object({
              Address: v.pipe(v.string(), v.description('Client street and number')),
              CountryId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description('Client country id'),
              ),
              Email: v.pipe(v.string(), v.description('Client email')),
              Name: v.pipe(v.string(), v.description('Client name')),
              PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
            }),
          ),
          ProductId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Product id'),
          ),
          Referral: v.pipe(v.string(), v.description('Represent the referral for this order')),
          ShippingAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Cost for shipping the product'),
          ),
          ShippingDescription: v.pipe(
            v.string(),
            v.description('Client instructions for shipping'),
          ),
          Status: v.pipe(
            v.picklist([
              'PendingPayment',
              'Processing',
              'Shipped',
              'Completed',
              'OnHold',
              'Cancelled',
              'Refunded',
              'Failed',
            ]),
            v.description('Order status'),
          ),
          SubTotalAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Sub total amount'),
          ),
          TaxAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Tax amount'),
          ),
          TotalAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Total amount'),
          ),
          WhatHappensNextDescription: v.pipe(
            v.string(),
            v.description('What happens next description'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment/supported',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/paymentlink/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          'queryOptions.page': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'queryOptions.pageSize': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/paymentlink/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', PaymentLinkSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AccessToken: v.string(),
          Client: v.partial(
            v.object({
              Address: v.string(),
              ClientCountryId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ClientCurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              CompanyRegistrationNumber: v.string(),
              DefaultDueDateInDays: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Email: v.string(),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Name: v.string(),
              PhoneNumber: v.string(),
              UiLanguageId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Vat: v.string(),
            }),
          ),
          ClientId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Currency: v.partial(
            v.object({
              Code: v.string(),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Name: v.string(),
              Symbol: v.string(),
              Value: v.string(),
            }),
          ),
          CurrencyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          DiscountAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Invoice: v.partial(
            v.object({
              AccessToken: v.string(),
              Activities: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      EstimationId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      EstimationNumber: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceNumber: v.string(),
                      Link: v.string(),
                      Message: v.string(),
                      OrderId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      OrderNumber: v.string(),
                      Type: v.picklist([
                        'Created',
                        'Draft',
                        'Cloned',
                        'SentViaEmail',
                        'SentViaSms',
                        'SentReminderViaEmail',
                        'SentReminderViaSms',
                        'Opened',
                        'Viewed',
                        'Rejected',
                        'Updated',
                        'Paid',
                        'Unpaid',
                        'Overdue',
                        'NewManualPayment',
                        'NewPaymentWithPaypal',
                        'NewPaymentWithStripe',
                        'NewPaymentWithPayoneer',
                        'SentToAccountant',
                        'DownloadedAsPdf',
                        'MarkAsPaidByTheClient',
                        'OpenedAttachment',
                        'NewPaymentWithSquare',
                        'NewPaymentWithKlikAndPay',
                        'NewPaymentWithRazorpay',
                        'NewPaymentWithWepay',
                        'NewPaymentWithHalkbank',
                        'ChangeStatus',
                        'OrderUpdated',
                        'OrderCreated',
                        'NewPaymentWithTwoCheckout',
                        'NewPaymentWithPaymentWall',
                        'NewPaymentWithBamboraEU',
                        'NewPaymentWithBamboraNA',
                        'Void',
                        'NewPaymentWithNlb',
                        'NewPaymentWithAuthorizeNet',
                        'NewPaymentWithBraintree',
                        'EstimationCreated',
                        'EstimationDraft',
                        'EstimationCloned',
                        'EstimationSentViaEmail',
                        'EstimationOpened',
                        'EstimationViewed',
                        'EstimationAccepted',
                        'EstimationRejected',
                        'EstimationUpdated',
                        'EstimationDownloadedAsPdf',
                        'InvoiceDigitallySigned',
                      ]),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                ),
              ),
              Attachments: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Link: v.string(),
                      ObfuscatedFileName: v.string(),
                      OriginalFileName: v.string(),
                      Size: v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      Type: v.picklist(['External', 'Uploaded']),
                    }),
                  ),
                ),
              ),
              ClientId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ClonedFromId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              CurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              DiscountAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Duedate: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              EnablePartialPayments: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EstimationId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              InvoiceCategoryId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              IsDigitallySigned: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              IssuedOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Items: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Cost: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      Description: v.string(),
                      DiscountAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      DiscountPercentage: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Quantity: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      SubTotalAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      TaxAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      TaxId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      TaxPercentage: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      TotalAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      WorkTypeId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                ),
              ),
              Notes: v.string(),
              Number: v.string(),
              OrderId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              PaymentGateways: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                    }),
                  ),
                ),
              ),
              PaymentLinkId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Payments: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Amount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Invoice: InvoiceSchema,
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      IsAutomatic: v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      Note: v.string(),
                      PaidOn: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      ReferenceId: v.string(),
                      Type: v.picklist([
                        'Other',
                        'Paypal',
                        'Stripe',
                        'Payoneer',
                        'Bank',
                        'Cash',
                        'Cheque',
                        'Ach',
                        'Sepa',
                        'Square',
                        'KlikAndPay',
                        'Razorpay',
                        'Wepay',
                        'Halkbank',
                        'TwoCheckout',
                        'PaymentWall',
                        'BamboraEU',
                        'BamboraNA',
                        'Nlb',
                        'AuthorizeNet',
                        'Braintree',
                      ]),
                    }),
                  ),
                ),
              ),
              PoNumber: v.string(),
              RecurringProfileId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ShouldSendReminders: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Status: v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
              SubTotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TaxAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Terms: v.string(),
              TotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          Items: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Cost: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  DiscountAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  DiscountPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  PaymentLinkId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Quantity: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  SubTotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Tax: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Percentage: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                  TaxAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TaxId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  TaxPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  WorkType: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Title: v.string(),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                  WorkTypeId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          Number: v.string(),
          SubTotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          TaxAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          TotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          User: v.partial(
            v.object({
              ActionNotificationsLastReadOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Email: v.string(),
              ExternalConnections: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      AccessToken: v.string(),
                      AccessTokenSecret: v.string(),
                      Data: v.string(),
                      ExpiresOn: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      ExternalUserId: v.string(),
                      ExternalUsername: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Provider: v.string(),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                ),
              ),
              HasBeenOnboarded: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              IsLocked: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              IsVerified: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              KnowledgeNotificationsLastReadOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              LastSeenOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Name: v.string(),
              Password: v.string(),
              PasswordSalt: v.string(),
              ReferralPath: v.string(),
              ReferredUsers: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ReferrerKey: v.string(),
              Settings: v.partial(
                v.object({
                  AccountantEmail: v.string(),
                  Address: v.string(),
                  ApiKey: v.string(),
                  ApiSecret: v.string(),
                  BackgroundImage: v.string(),
                  Bank: v.string(),
                  BankAccount: v.string(),
                  Cname: v.string(),
                  CompanyRegistrationNumber: v.string(),
                  Country: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Value: v.string(),
                    }),
                  ),
                  CountryId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Currency: v.partial(
                    v.object({
                      Code: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Symbol: v.string(),
                      Value: v.string(),
                    }),
                  ),
                  CurrencyId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  CurrencySymbol: v.string(),
                  DefaultDateFormat: v.string(),
                  DefaultDueDateInDays: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  DoNotTrack: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  EnableClientPortal: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  EnablePredictiveInvoicing: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  EnableRecurringInvoicing: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  HasInvoiceLogo: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  Iban: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceTemplate: v.picklist(['Default', 'Template1', 'Template2']),
                  InvoiceTemplateColorHex: v.string(),
                  PhoneNumber: v.string(),
                  Profession: v.picklist([
                    'Other',
                    'DesignAndCreative',
                    'SoftwareDevelopment',
                    'ContentWritingAndMarketing',
                    'Freelancers',
                    'Consultants',
                    'Smes',
                    'Enterprise',
                    'ECommerce',
                    'Individual',
                  ]),
                  ReceiveSmsNotifications: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  ReferralProgram: v.picklist(['Enabled', 'Disabled']),
                  StoreCheckoutFields: v.picklist(['ShowMinimumRequiredFields', 'ShowAllFields']),
                  StoreColorHex: v.string(),
                  StoreCurrency: v.partial(
                    v.object({
                      Code: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Symbol: v.string(),
                      Value: v.string(),
                    }),
                  ),
                  StoreCurrencyId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  StoreCustomJavaScript: v.string(),
                  StoreDescription: v.string(),
                  StoreEmail: v.string(),
                  StoreLanguage: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      UiCulture: v.string(),
                    }),
                  ),
                  StoreLanguageId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  StoreName: v.string(),
                  StorePurchaseEmailMessage: v.string(),
                  StorePurchaseThankYouMessage: v.string(),
                  StoreTextColorHex: v.string(),
                  StoreUrl: v.string(),
                  SubscribeToProductEmails: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  Swift: v.string(),
                  Terms: v.string(),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  UserSignature: v.string(),
                  VatNumber: v.string(),
                  YearsOfExperience: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              Status: v.picklist(['Normal', 'Fraudlent', 'Locked']),
              SubscriptionPlan: v.partial(
                v.object({
                  CancellatedOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  CouponCode: v.string(),
                  CurrencyCode: v.string(),
                  ExternalIdentifier: v.string(),
                  Features: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.picklist(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname']),
                    ),
                  ),
                  HasDuePayment: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  HasDuePaymentSince: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Identifier: v.string(),
                  IsActive: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  IsLifetime: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  LastPaymentOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  MaxClients: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  OnHold: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  OrderIdentifier: v.string(),
                  Price: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Recurrence: v.picklist(['Monthly', 'Yearly']),
                  SaleId: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  Status: v.picklist([
                    'ActiveTrial',
                    'ExpiredTrial',
                    'Active',
                    'Canceled',
                    'Fraudlent',
                  ]),
                  SystemCancelationReason: v.picklist(['FailToCaptureFee', 'Fraud']),
                  TrialEndsOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  TrialNumberOfDays: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  TrialStartsOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Version: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              Type: v.picklist(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
              Username: v.string(),
              VerifiedOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              YearsOfExperience: v.picklist(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
            }),
          ),
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/paymentlink/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', PaymentLinkSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AccessToken: v.string(),
          Client: v.partial(
            v.object({
              Address: v.string(),
              ClientCountryId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ClientCurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              CompanyRegistrationNumber: v.string(),
              DefaultDueDateInDays: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Email: v.string(),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Name: v.string(),
              PhoneNumber: v.string(),
              UiLanguageId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Vat: v.string(),
            }),
          ),
          ClientId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Currency: v.partial(
            v.object({
              Code: v.string(),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Name: v.string(),
              Symbol: v.string(),
              Value: v.string(),
            }),
          ),
          CurrencyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          DiscountAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Invoice: v.partial(
            v.object({
              AccessToken: v.string(),
              Activities: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      EstimationId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      EstimationNumber: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceNumber: v.string(),
                      Link: v.string(),
                      Message: v.string(),
                      OrderId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      OrderNumber: v.string(),
                      Type: v.picklist([
                        'Created',
                        'Draft',
                        'Cloned',
                        'SentViaEmail',
                        'SentViaSms',
                        'SentReminderViaEmail',
                        'SentReminderViaSms',
                        'Opened',
                        'Viewed',
                        'Rejected',
                        'Updated',
                        'Paid',
                        'Unpaid',
                        'Overdue',
                        'NewManualPayment',
                        'NewPaymentWithPaypal',
                        'NewPaymentWithStripe',
                        'NewPaymentWithPayoneer',
                        'SentToAccountant',
                        'DownloadedAsPdf',
                        'MarkAsPaidByTheClient',
                        'OpenedAttachment',
                        'NewPaymentWithSquare',
                        'NewPaymentWithKlikAndPay',
                        'NewPaymentWithRazorpay',
                        'NewPaymentWithWepay',
                        'NewPaymentWithHalkbank',
                        'ChangeStatus',
                        'OrderUpdated',
                        'OrderCreated',
                        'NewPaymentWithTwoCheckout',
                        'NewPaymentWithPaymentWall',
                        'NewPaymentWithBamboraEU',
                        'NewPaymentWithBamboraNA',
                        'Void',
                        'NewPaymentWithNlb',
                        'NewPaymentWithAuthorizeNet',
                        'NewPaymentWithBraintree',
                        'EstimationCreated',
                        'EstimationDraft',
                        'EstimationCloned',
                        'EstimationSentViaEmail',
                        'EstimationOpened',
                        'EstimationViewed',
                        'EstimationAccepted',
                        'EstimationRejected',
                        'EstimationUpdated',
                        'EstimationDownloadedAsPdf',
                        'InvoiceDigitallySigned',
                      ]),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                ),
              ),
              Attachments: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Link: v.string(),
                      ObfuscatedFileName: v.string(),
                      OriginalFileName: v.string(),
                      Size: v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      Type: v.picklist(['External', 'Uploaded']),
                    }),
                  ),
                ),
              ),
              ClientId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ClonedFromId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              CurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              DiscountAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Duedate: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              EnablePartialPayments: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EstimationId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              InvoiceCategoryId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              IsDigitallySigned: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              IssuedOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Items: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Cost: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      Description: v.string(),
                      DiscountAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      DiscountPercentage: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Quantity: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      SubTotalAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      TaxAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      TaxId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      TaxPercentage: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      TotalAmount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      WorkTypeId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                ),
              ),
              Notes: v.string(),
              Number: v.string(),
              OrderId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              PaymentGateways: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                    }),
                  ),
                ),
              ),
              PaymentLinkId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Payments: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      Amount: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Invoice: InvoiceSchema,
                      InvoiceId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      IsAutomatic: v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      Note: v.string(),
                      PaidOn: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      ReferenceId: v.string(),
                      Type: v.picklist([
                        'Other',
                        'Paypal',
                        'Stripe',
                        'Payoneer',
                        'Bank',
                        'Cash',
                        'Cheque',
                        'Ach',
                        'Sepa',
                        'Square',
                        'KlikAndPay',
                        'Razorpay',
                        'Wepay',
                        'Halkbank',
                        'TwoCheckout',
                        'PaymentWall',
                        'BamboraEU',
                        'BamboraNA',
                        'Nlb',
                        'AuthorizeNet',
                        'Braintree',
                      ]),
                    }),
                  ),
                ),
              ),
              PoNumber: v.string(),
              RecurringProfileId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ShouldSendReminders: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Status: v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
              SubTotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TaxAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Terms: v.string(),
              TotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          Items: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Cost: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  DiscountAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  DiscountPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  PaymentLinkId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Quantity: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  SubTotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Tax: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Percentage: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                  TaxAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TaxId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  TaxPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  WorkType: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Title: v.string(),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                  WorkTypeId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          Number: v.string(),
          SubTotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          TaxAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          TotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          User: v.partial(
            v.object({
              ActionNotificationsLastReadOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Email: v.string(),
              ExternalConnections: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.partial(
                    v.object({
                      AccessToken: v.string(),
                      AccessTokenSecret: v.string(),
                      Data: v.string(),
                      ExpiresOn: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      ExternalUserId: v.string(),
                      ExternalUsername: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Provider: v.string(),
                      UserId: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                  ),
                ),
              ),
              HasBeenOnboarded: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              IsLocked: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              IsVerified: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              KnowledgeNotificationsLastReadOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              LastSeenOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Name: v.string(),
              Password: v.string(),
              PasswordSalt: v.string(),
              ReferralPath: v.string(),
              ReferredUsers: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              ReferrerKey: v.string(),
              Settings: v.partial(
                v.object({
                  AccountantEmail: v.string(),
                  Address: v.string(),
                  ApiKey: v.string(),
                  ApiSecret: v.string(),
                  BackgroundImage: v.string(),
                  Bank: v.string(),
                  BankAccount: v.string(),
                  Cname: v.string(),
                  CompanyRegistrationNumber: v.string(),
                  Country: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Value: v.string(),
                    }),
                  ),
                  CountryId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Currency: v.partial(
                    v.object({
                      Code: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Symbol: v.string(),
                      Value: v.string(),
                    }),
                  ),
                  CurrencyId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  CurrencySymbol: v.string(),
                  DefaultDateFormat: v.string(),
                  DefaultDueDateInDays: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  DoNotTrack: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  EnableClientPortal: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  EnablePredictiveInvoicing: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  EnableRecurringInvoicing: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  HasInvoiceLogo: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  Iban: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceTemplate: v.picklist(['Default', 'Template1', 'Template2']),
                  InvoiceTemplateColorHex: v.string(),
                  PhoneNumber: v.string(),
                  Profession: v.picklist([
                    'Other',
                    'DesignAndCreative',
                    'SoftwareDevelopment',
                    'ContentWritingAndMarketing',
                    'Freelancers',
                    'Consultants',
                    'Smes',
                    'Enterprise',
                    'ECommerce',
                    'Individual',
                  ]),
                  ReceiveSmsNotifications: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  ReferralProgram: v.picklist(['Enabled', 'Disabled']),
                  StoreCheckoutFields: v.picklist(['ShowMinimumRequiredFields', 'ShowAllFields']),
                  StoreColorHex: v.string(),
                  StoreCurrency: v.partial(
                    v.object({
                      Code: v.string(),
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      Symbol: v.string(),
                      Value: v.string(),
                    }),
                  ),
                  StoreCurrencyId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  StoreCustomJavaScript: v.string(),
                  StoreDescription: v.string(),
                  StoreEmail: v.string(),
                  StoreLanguage: v.partial(
                    v.object({
                      Id: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      Name: v.string(),
                      UiCulture: v.string(),
                    }),
                  ),
                  StoreLanguageId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  StoreName: v.string(),
                  StorePurchaseEmailMessage: v.string(),
                  StorePurchaseThankYouMessage: v.string(),
                  StoreTextColorHex: v.string(),
                  StoreUrl: v.string(),
                  SubscribeToProductEmails: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  Swift: v.string(),
                  Terms: v.string(),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  UserSignature: v.string(),
                  VatNumber: v.string(),
                  YearsOfExperience: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              Status: v.picklist(['Normal', 'Fraudlent', 'Locked']),
              SubscriptionPlan: v.partial(
                v.object({
                  CancellatedOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  CouponCode: v.string(),
                  CurrencyCode: v.string(),
                  ExternalIdentifier: v.string(),
                  Features: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.picklist(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname']),
                    ),
                  ),
                  HasDuePayment: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  HasDuePaymentSince: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Identifier: v.string(),
                  IsActive: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  IsLifetime: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  LastPaymentOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  MaxClients: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  OnHold: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  OrderIdentifier: v.string(),
                  Price: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Recurrence: v.picklist(['Monthly', 'Yearly']),
                  SaleId: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  Status: v.picklist([
                    'ActiveTrial',
                    'ExpiredTrial',
                    'Active',
                    'Canceled',
                    'Fraudlent',
                  ]),
                  SystemCancelationReason: v.picklist(['FailToCaptureFee', 'Fraud']),
                  TrialEndsOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  TrialNumberOfDays: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  TrialStartsOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Version: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              Type: v.picklist(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
              Username: v.string(),
              VerifiedOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              YearsOfExperience: v.picklist(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
            }),
          ),
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/paymentlink/uri',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/product/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          'queryOptions.page': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'queryOptions.pageSize': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ProductDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of product to be deleted'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/product/details',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ProductCreateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
          Attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product attachment id'),
                    ),
                    Link: v.pipe(v.string(), v.description('Link to the file')),
                    ObfuscatedFileName: v.pipe(
                      v.string(),
                      v.description('Hashed file name to avoid url wildguessing'),
                    ),
                    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                    Size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('File size number in bytes'),
                    ),
                    Type: v.pipe(
                      v.picklist(['External', 'Uploaded']),
                      v.description('Type of the link (Attached or external)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product attachments'),
          ),
          ButtonCallToAction: v.pipe(
            v.string(),
            v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
          ),
          Coupons: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Code: v.pipe(
                      v.string(),
                      v.description('Coupon to apply in order to get the discount'),
                    ),
                    DiscountAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount amount'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage'),
                    ),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product coupon id'),
                    ),
                    ValidUntil: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Coupon expiration date'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product coupons'),
          ),
          CurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Foreign key Currency'),
          ),
          Description: v.pipe(v.string(), v.description('Product description')),
          Discounts: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    DiscountAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount amount'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage'),
                    ),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product discount id'),
                    ),
                    Name: v.pipe(v.string(), v.description('Name')),
                    ValidFrom: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Discount start date'),
                    ),
                    ValidTo: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Discount expiration date'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product discounts'),
          ),
          IsFeatured: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicate that the product is set as featured'),
          ),
          Items: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Cost: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Work item cost'),
                    ),
                    Description: v.pipe(v.string(), v.description('General description')),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product item id'),
                    ),
                    MinimumQuantity: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Minimum required quantity in order to buy a work item'),
                    ),
                    ReferenceId: v.pipe(v.string(), v.description('Product SKU')),
                    SubTotalAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Subtotal amount of product'),
                    ),
                    TaxAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Tax amount'),
                    ),
                    TaxId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Foreign key Tax id'),
                    ),
                    TaxPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Tax percentage'),
                    ),
                    TotalAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Total amount of product'),
                    ),
                    WorkTypeId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Foreign key work type id'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product items'),
          ),
          Name: v.pipe(v.string(), v.description('Product alias')),
          PaymentGateways: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ProductGatewayApiModelSchema),
            ),
            v.description('List of enabled payment gateways for this product'),
          ),
          ShippingAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Cost for shipping the product'),
          ),
          ShippingDescription: v.pipe(
            v.string(),
            v.description('Client instructions for shipping'),
          ),
          Status: v.pipe(
            v.picklist(['Active', 'NotAvailable', 'Inactive']),
            v.description('Product availability status'),
          ),
          WhatHappensNextDescription: v.pipe(
            v.string(),
            v.description('What happens next description'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/update',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', ProductUpdateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
          Attachments: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product attachment id'),
                    ),
                    Link: v.pipe(v.string(), v.description('Link to the file')),
                    ObfuscatedFileName: v.pipe(
                      v.string(),
                      v.description('Hashed file name to avoid url wildguessing'),
                    ),
                    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                    Size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('File size number in bytes'),
                    ),
                    Type: v.pipe(
                      v.picklist(['External', 'Uploaded']),
                      v.description('Type of the link (Attached or external)'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product attachments'),
          ),
          ButtonCallToAction: v.pipe(
            v.string(),
            v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
          ),
          Coupons: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Code: v.pipe(
                      v.string(),
                      v.description('Coupon to apply in order to get the discount'),
                    ),
                    DiscountAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount amount'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage'),
                    ),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product coupon id'),
                    ),
                    ValidUntil: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Coupon expiration date'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product coupons'),
          ),
          CurrencyId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Foreign key Currency'),
          ),
          Description: v.pipe(v.string(), v.description('Product description')),
          Discounts: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    DiscountAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount amount'),
                    ),
                    DiscountPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Discount percentage'),
                    ),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product discount id'),
                    ),
                    Name: v.pipe(v.string(), v.description('Name')),
                    ValidFrom: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Discount start date'),
                    ),
                    ValidTo: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Discount expiration date'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product discounts'),
          ),
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Product id'),
          ),
          IsFeatured: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicate that the product is set as featured'),
          ),
          Items: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    Cost: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Work item cost'),
                    ),
                    Description: v.pipe(v.string(), v.description('General description')),
                    Id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Product item id'),
                    ),
                    MinimumQuantity: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Minimum required quantity in order to buy a work item'),
                    ),
                    ReferenceId: v.pipe(v.string(), v.description('Product SKU')),
                    SubTotalAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Subtotal amount of product'),
                    ),
                    TaxAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Tax amount'),
                    ),
                    TaxId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Foreign key Tax id'),
                    ),
                    TaxPercentage: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Tax percentage'),
                    ),
                    TotalAmount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Total amount of product'),
                    ),
                    WorkTypeId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Foreign key work type id'),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of product items'),
          ),
          Name: v.pipe(v.string(), v.description('Product alias')),
          PaymentGateways: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ProductGatewayApiModelSchema),
            ),
            v.description('List of enabled payment gateways for this product'),
          ),
          ShippingAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Cost for shipping the product'),
          ),
          ShippingDescription: v.pipe(
            v.string(),
            v.description('Client instructions for shipping'),
          ),
          Status: v.pipe(
            v.picklist(['Active', 'NotAvailable', 'Inactive']),
            v.description('Product availability status'),
          ),
          WhatHappensNextDescription: v.pipe(
            v.string(),
            v.description('What happens next description'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tax/all',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', TaxDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of tax to be deleted'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', TaxCreateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.description('Name of the task')),
          Percentage: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Task percentage. Ex: 18%'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/update',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', TaxUpdateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Entity id'),
          ),
          Name: v.pipe(v.string(), v.description('Name of the task')),
          Percentage: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Task percentage. Ex: 18%'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/all',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/delete',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', WorkTypeDeleteApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Id of work type to be deleted'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/details',
    sValidator(
      'query',
      v.object({
        workTypeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/new',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', WorkTypeCreateApiModelSchema),
    sValidator('form', WorkTypeCreateApiModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          'queryOptions.query': v.string(),
          'queryOptions.orderBy': v.string(),
          'queryOptions.order': v.picklist(['None', 'Asc', 'Desc']),
          'queryOptions.page': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'queryOptions.pageSize': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/update',
    sValidator(
      'header',
      v.object({
        'x-auth-key': v.optional(v.string(), '[authentication key]'),
        'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
      }),
    ),
    sValidator('json', WorkTypeUpdateApiModelSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Entity id'),
          ),
          Title: v.pipe(
            v.string(),
            v.description('Indicates the title of of the work type (Logo design, development...)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
