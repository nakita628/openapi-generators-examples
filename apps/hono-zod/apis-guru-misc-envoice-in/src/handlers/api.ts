import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/candelete',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ClientDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of client to be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/details',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ClientCreateApiModelSchema),
    sValidator(
      'form',
      z.object({
        AdditionalEmails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AdditionalClientEmailApiModelSchema),
          )
          .meta({ description: 'Client additional emails contact for CC' })
          .exactOptional(),
        Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
        ClientCountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicates the country where the clients is from' })
          .exactOptional(),
        ClientCurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicates the default system currency used by the user for the client',
          })
          .exactOptional(),
        CompanyRegistrationNumber: z
          .string()
          .meta({ description: "Client's Company Registration Number" })
          .exactOptional(),
        DefaultDueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client custom payment terms' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
        UiLanguageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
          .exactOptional(),
        Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/update',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ClientUpdateApiModelSchema),
    sValidator(
      'form',
      z.object({
        AdditionalEmails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AdditionalClientEmailApiModelSchema),
          )
          .meta({ description: 'Client additional emails contact for CC' })
          .exactOptional(),
        Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
        ClientCountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicates the country where the clients is from' })
          .exactOptional(),
        ClientCurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicates the default system currency used by the user for the client',
          })
          .exactOptional(),
        CompanyRegistrationNumber: z
          .string()
          .meta({ description: "Client's Company Registration Number" })
          .exactOptional(),
        DefaultDueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client custom payment terms' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
        UiLanguageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
          .exactOptional(),
        Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/all',
    sValidator(
      'query',
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/changestatus',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationChangeStatusApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Estimation Id' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Accepted', 'Rejected'])
          .meta({ description: 'New status of the estimation' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/convert',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', z.int32()),
    sValidator(
      'form',
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of estimation to be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/details',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationCreateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this estimation is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicate from which estimation this estimation has been cloned from',
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the estimation amounts' })
          .exactOptional(),
        ExpiresOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation will be proclamed as due' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the estimation item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the estimation' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EstimationGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this estimation' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Accepted', 'Rejected'])
          .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/sendtoclient',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', SendEstimationToClientApiModelSchema),
    sValidator(
      'form',
      z.object({
        AttachPdf: z.stringbool().meta({ description: 'Should attach pdf file' }).exactOptional(),
        EstimationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the estimation' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the estimation' })
          .exactOptional(),
        Message: z
          .string()
          .meta({ description: 'Message to be embedded in the email' })
          .exactOptional(),
        SendToSelf: z
          .stringbool()
          .meta({ description: 'Should email copy be send to self' })
          .exactOptional(),
        Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/status',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/update',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', EstimationUpdateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of estimation attachment' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this estimation is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicate from which estimation this estimation has been cloned from',
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the estimation amounts' })
          .exactOptional(),
        ExpiresOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation will be proclamed as due' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'estimation id' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the estimation item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of estimation item' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the estimation' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EstimationGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this estimation' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Accepted', 'Rejected'])
          .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/uri',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/countries',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/currencies',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/dateformats',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/uilanguages',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/all',
    sValidator(
      'query',
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/allcategories',
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/changestatus',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ChangeStatusApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Invoice Id' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
          .meta({ description: 'New status of the invoice' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of invoice to be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/deletecategory',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceCategoryDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/details',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceCreateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this invoice is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the invoice amounts' })
          .exactOptional(),
        Duedate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice will be proclamed as due' })
          .exactOptional(),
        InvoiceCategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the invoice category' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the invoice item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the invoice' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this invoice' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        RecurringProfile: z
          .object({
            DayOfMonth: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Day of month when the recurrance should happen' })
              .exactOptional(),
            DayOfWeek: z
              .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
              .meta({ description: 'Day when the recurrance should happen' })
              .exactOptional(),
            DueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description:
                  'Total number of days for the client to pay the invoice after issuing it',
              })
              .exactOptional(),
            EndOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance should stop' })
              .exactOptional(),
            Month: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Month when the recurrance should happen' })
              .exactOptional(),
            RecurrancePattern: z
              .enum(['Daily', 'Weekly', 'Monthly', 'Yearly'])
              .meta({ description: 'How often the recurrance occurs' })
              .exactOptional(),
            RecurranceValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
              })
              .exactOptional(),
            StartOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance has started' })
              .exactOptional(),
            Status: z
              .enum(['Pending', 'Active', 'Cancelled', 'Finished'])
              .meta({ description: 'The status of the recurrance' })
              .exactOptional(),
            Title: z
              .string()
              .meta({
                description:
                  'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
              })
              .exactOptional(),
          })
          .meta({ description: 'Definition of invoice recurring profile' })
          .exactOptional(),
        RecurringProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the recurring profile' })
          .exactOptional(),
        ShouldSendReminders: z
          .stringbool()
          .meta({ description: 'Should send email reminders to client?' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
          .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/newcategory',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        signedVersion: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/sendtoaccountant',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', SendInvoiceToAccountantApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the invoice' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/sendtoclient',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', SendInvoiceToClientApiModelSchema),
    sValidator(
      'form',
      z.object({
        AttachPdf: z.stringbool().meta({ description: 'Should attach pdf file' }).exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the invoice' })
          .exactOptional(),
        InvoiceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the invoice' })
          .exactOptional(),
        Message: z
          .string()
          .meta({ description: 'Message to be embedded in the email' })
          .exactOptional(),
        SendToSelf: z
          .stringbool()
          .meta({ description: 'Should email copy be send to self' })
          .exactOptional(),
        Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/status',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/update',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceUpdateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of invoice attachment' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this invoice is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the invoice amounts' })
          .exactOptional(),
        Duedate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice will be proclamed as due' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Invoice id' })
          .exactOptional(),
        InvoiceCategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the invoice category' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the invoice item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of invoice item' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the invoice' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this invoice' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        RecurringProfile: z
          .object({
            DayOfMonth: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Day of month when the recurrance should happen' })
              .exactOptional(),
            DayOfWeek: z
              .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
              .meta({ description: 'Day when the recurrance should happen' })
              .exactOptional(),
            DueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description:
                  'Total number of days for the client to pay the invoice after issuing it',
              })
              .exactOptional(),
            EndOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance should stop' })
              .exactOptional(),
            Month: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Month when the recurrance should happen' })
              .exactOptional(),
            RecurrancePattern: z
              .enum(['Daily', 'Weekly', 'Monthly', 'Yearly'])
              .meta({ description: 'How often the recurrance occurs' })
              .exactOptional(),
            RecurranceValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
              })
              .exactOptional(),
            StartOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance has started' })
              .exactOptional(),
            Status: z
              .enum(['Pending', 'Active', 'Cancelled', 'Finished'])
              .meta({ description: 'The status of the recurrance' })
              .exactOptional(),
            Title: z
              .string()
              .meta({
                description:
                  'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
              })
              .exactOptional(),
          })
          .meta({ description: 'Definition of invoice recurring profile' })
          .exactOptional(),
        RecurringProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the recurring profile' })
          .exactOptional(),
        ShouldSendReminders: z
          .stringbool()
          .meta({ description: 'Should send email reminders to client?' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
          .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/updatecategory',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', InvoiceCategoryUpdateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Category name' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/uri',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/order/all',
    sValidator(
      'query',
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/changeshippingdetails',
    sValidator(
      'query',
      z.object({
        orderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', OrderShippingDetailsApiModelSchema),
    sValidator(
      'form',
      z.object({
        Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
        CountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client country id' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Name: z.string().meta({ description: 'Client name' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/changestatus',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ChangeOrderStatusApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Order Id' })
          .exactOptional(),
        Reason: z.string().meta({ description: 'Reason for status change' }).exactOptional(),
        Status: z
          .enum([
            'PendingPayment',
            'Processing',
            'Shipped',
            'Completed',
            'OnHold',
            'Cancelled',
            'Refunded',
            'Failed',
          ])
          .meta({ description: 'New status of the order' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', OrderDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of order to be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/order/details',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', OrderCreateApiModelSchema),
    sValidator(
      'form',
      z.object({
        AfterPaymentDescription: z
          .string()
          .meta({ description: 'After payment description' })
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of Order attachments' })
          .exactOptional(),
        CouponCode: z
          .string()
          .meta({ description: 'Coupon to apply in order to get the discount' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Foreign key Currency' })
          .exactOptional(),
        Description: z.string().meta({ description: 'Product description' }).exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Discount amount' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item cost' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'General description' })
                  .exactOptional(),
                ProductItemId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key product item id' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item quantity' })
                  .exactOptional(),
                ReferenceId: z.string().meta({ description: 'Order SKU' }).exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Subtotal amount of product' })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax amount' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key Tax id' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax percentage' })
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Total amount of product' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key work type id' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of Order items' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
        Note: z.string().meta({ description: 'Customer note to seller' }).exactOptional(),
        OrderBillingDetails: z
          .object({
            Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
            CountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Client country id' })
              .exactOptional(),
            Email: z.string().meta({ description: 'Client email' }).exactOptional(),
            Name: z.string().meta({ description: 'Client name' }).exactOptional(),
            PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
          })
          .exactOptional(),
        OrderShippingDetails: z
          .object({
            Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
            CountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Client country id' })
              .exactOptional(),
            Email: z.string().meta({ description: 'Client email' }).exactOptional(),
            Name: z.string().meta({ description: 'Client name' }).exactOptional(),
            PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
          })
          .exactOptional(),
        ProductId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Product id' })
          .exactOptional(),
        Referral: z
          .string()
          .meta({ description: 'Represent the referral for this order' })
          .exactOptional(),
        ShippingAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Cost for shipping the product' })
          .exactOptional(),
        ShippingDescription: z
          .string()
          .meta({ description: 'Client instructions for shipping' })
          .exactOptional(),
        Status: z
          .enum([
            'PendingPayment',
            'Processing',
            'Shipped',
            'Completed',
            'OnHold',
            'Cancelled',
            'Refunded',
            'Failed',
          ])
          .meta({ description: 'Order status' })
          .exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Sub total amount' })
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Tax amount' })
          .exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Total amount' })
          .exactOptional(),
        WhatHappensNextDescription: z
          .string()
          .meta({ description: 'What happens next description' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment/supported',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/paymentlink/all',
    sValidator(
      'query',
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/paymentlink/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', PaymentLinkSchema),
    sValidator(
      'form',
      z.object({
        AccessToken: z.string().exactOptional(),
        Client: z
          .object({
            Address: z.string().exactOptional(),
            ClientCountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClientCurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CompanyRegistrationNumber: z.string().exactOptional(),
            DefaultDueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Email: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            PhoneNumber: z.string().exactOptional(),
            UiLanguageId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Vat: z.string().exactOptional(),
          })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Currency: z
          .object({
            Code: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            Symbol: z.string().exactOptional(),
            Value: z.string().exactOptional(),
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Invoice: z
          .object({
            AccessToken: z.string().exactOptional(),
            Activities: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    EstimationId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    EstimationNumber: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceNumber: z.string().exactOptional(),
                    Link: z.string().exactOptional(),
                    Message: z.string().exactOptional(),
                    OrderId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    OrderNumber: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Attachments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Link: z.string().exactOptional(),
                    ObfuscatedFileName: z.string().exactOptional(),
                    OriginalFileName: z.string().exactOptional(),
                    Size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    Type: z.enum(['External', 'Uploaded']).exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            ClientId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClonedFromId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Duedate: z.iso.datetime({ offset: true }).exactOptional(),
            EnablePartialPayments: z.stringbool().exactOptional(),
            EstimationId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            InvoiceCategoryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsDigitallySigned: z.stringbool().exactOptional(),
            IssuedOn: z.iso.datetime({ offset: true }).exactOptional(),
            Items: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Cost: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Description: z.string().exactOptional(),
                    DiscountAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    DiscountPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Quantity: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    SubTotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    TaxPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    WorkTypeId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Notes: z.string().exactOptional(),
            Number: z.string().exactOptional(),
            OrderId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            PaymentGateways: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PaymentLinkId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Payments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Amount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Invoice: InvoiceSchema.exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    IsAutomatic: z.stringbool().exactOptional(),
                    Note: z.string().exactOptional(),
                    PaidOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ReferenceId: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PoNumber: z.string().exactOptional(),
            RecurringProfileId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ShouldSendReminders: z.stringbool().exactOptional(),
            Status: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Terms: z.string().exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                PaymentLinkId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Tax: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Percentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                WorkType: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Title: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Number: z.string().exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        User: z
          .object({
            ActionNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            Email: z.string().exactOptional(),
            ExternalConnections: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    AccessToken: z.string().exactOptional(),
                    AccessTokenSecret: z.string().exactOptional(),
                    Data: z.string().exactOptional(),
                    ExpiresOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ExternalUserId: z.string().exactOptional(),
                    ExternalUsername: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Provider: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            HasBeenOnboarded: z.stringbool().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsLocked: z.stringbool().exactOptional(),
            IsVerified: z.stringbool().exactOptional(),
            KnowledgeNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            LastSeenOn: z.iso.datetime({ offset: true }).exactOptional(),
            Name: z.string().exactOptional(),
            Password: z.string().exactOptional(),
            PasswordSalt: z.string().exactOptional(),
            ReferralPath: z.string().exactOptional(),
            ReferredUsers: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ReferrerKey: z.string().exactOptional(),
            Settings: z
              .object({
                AccountantEmail: z.string().exactOptional(),
                Address: z.string().exactOptional(),
                ApiKey: z.string().exactOptional(),
                ApiSecret: z.string().exactOptional(),
                BackgroundImage: z.string().exactOptional(),
                Bank: z.string().exactOptional(),
                BankAccount: z.string().exactOptional(),
                Cname: z.string().exactOptional(),
                CompanyRegistrationNumber: z.string().exactOptional(),
                Country: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CountryId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Currency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                CurrencySymbol: z.string().exactOptional(),
                DefaultDateFormat: z.string().exactOptional(),
                DefaultDueDateInDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                DoNotTrack: z.stringbool().exactOptional(),
                EnableClientPortal: z.stringbool().exactOptional(),
                EnablePredictiveInvoicing: z.stringbool().exactOptional(),
                EnableRecurringInvoicing: z.stringbool().exactOptional(),
                HasInvoiceLogo: z.stringbool().exactOptional(),
                Iban: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceTemplate: z.enum(['Default', 'Template1', 'Template2']).exactOptional(),
                InvoiceTemplateColorHex: z.string().exactOptional(),
                PhoneNumber: z.string().exactOptional(),
                Profession: z
                  .enum([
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
                  ])
                  .exactOptional(),
                ReceiveSmsNotifications: z.stringbool().exactOptional(),
                ReferralProgram: z.enum(['Enabled', 'Disabled']).exactOptional(),
                StoreCheckoutFields: z
                  .enum(['ShowMinimumRequiredFields', 'ShowAllFields'])
                  .exactOptional(),
                StoreColorHex: z.string().exactOptional(),
                StoreCurrency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreCurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreCustomJavaScript: z.string().exactOptional(),
                StoreDescription: z.string().exactOptional(),
                StoreEmail: z.string().exactOptional(),
                StoreLanguage: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    UiCulture: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreLanguageId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreName: z.string().exactOptional(),
                StorePurchaseEmailMessage: z.string().exactOptional(),
                StorePurchaseThankYouMessage: z.string().exactOptional(),
                StoreTextColorHex: z.string().exactOptional(),
                StoreUrl: z.string().exactOptional(),
                SubscribeToProductEmails: z.stringbool().exactOptional(),
                Swift: z.string().exactOptional(),
                Terms: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                UserSignature: z.string().exactOptional(),
                VatNumber: z.string().exactOptional(),
                YearsOfExperience: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Status: z.enum(['Normal', 'Fraudlent', 'Locked']).exactOptional(),
            SubscriptionPlan: z
              .object({
                CancellatedOn: z.iso.datetime({ offset: true }).exactOptional(),
                CouponCode: z.string().exactOptional(),
                CurrencyCode: z.string().exactOptional(),
                ExternalIdentifier: z.string().exactOptional(),
                Features: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.enum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
                  )
                  .exactOptional(),
                HasDuePayment: z.stringbool().exactOptional(),
                HasDuePaymentSince: z.iso.datetime({ offset: true }).exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Identifier: z.string().exactOptional(),
                IsActive: z.stringbool().exactOptional(),
                IsLifetime: z.stringbool().exactOptional(),
                LastPaymentOn: z.iso.datetime({ offset: true }).exactOptional(),
                MaxClients: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                OnHold: z.stringbool().exactOptional(),
                OrderIdentifier: z.string().exactOptional(),
                Price: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Recurrence: z.enum(['Monthly', 'Yearly']).exactOptional(),
                SaleId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                Status: z
                  .enum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'])
                  .exactOptional(),
                SystemCancelationReason: z.enum(['FailToCaptureFee', 'Fraud']).exactOptional(),
                TrialEndsOn: z.iso.datetime({ offset: true }).exactOptional(),
                TrialNumberOfDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TrialStartsOn: z.iso.datetime({ offset: true }).exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Version: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Type: z
              .enum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator'])
              .exactOptional(),
            Username: z.string().exactOptional(),
            VerifiedOn: z.iso.datetime({ offset: true }).exactOptional(),
            YearsOfExperience: z
              .enum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus'])
              .exactOptional(),
          })
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/paymentlink/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', PaymentLinkSchema),
    sValidator(
      'form',
      z.object({
        AccessToken: z.string().exactOptional(),
        Client: z
          .object({
            Address: z.string().exactOptional(),
            ClientCountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClientCurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CompanyRegistrationNumber: z.string().exactOptional(),
            DefaultDueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Email: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            PhoneNumber: z.string().exactOptional(),
            UiLanguageId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Vat: z.string().exactOptional(),
          })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Currency: z
          .object({
            Code: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            Symbol: z.string().exactOptional(),
            Value: z.string().exactOptional(),
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Invoice: z
          .object({
            AccessToken: z.string().exactOptional(),
            Activities: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    EstimationId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    EstimationNumber: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceNumber: z.string().exactOptional(),
                    Link: z.string().exactOptional(),
                    Message: z.string().exactOptional(),
                    OrderId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    OrderNumber: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Attachments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Link: z.string().exactOptional(),
                    ObfuscatedFileName: z.string().exactOptional(),
                    OriginalFileName: z.string().exactOptional(),
                    Size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    Type: z.enum(['External', 'Uploaded']).exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            ClientId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClonedFromId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Duedate: z.iso.datetime({ offset: true }).exactOptional(),
            EnablePartialPayments: z.stringbool().exactOptional(),
            EstimationId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            InvoiceCategoryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsDigitallySigned: z.stringbool().exactOptional(),
            IssuedOn: z.iso.datetime({ offset: true }).exactOptional(),
            Items: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Cost: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Description: z.string().exactOptional(),
                    DiscountAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    DiscountPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Quantity: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    SubTotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    TaxPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    WorkTypeId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Notes: z.string().exactOptional(),
            Number: z.string().exactOptional(),
            OrderId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            PaymentGateways: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PaymentLinkId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Payments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Amount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Invoice: InvoiceSchema.exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    IsAutomatic: z.stringbool().exactOptional(),
                    Note: z.string().exactOptional(),
                    PaidOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ReferenceId: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PoNumber: z.string().exactOptional(),
            RecurringProfileId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ShouldSendReminders: z.stringbool().exactOptional(),
            Status: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Terms: z.string().exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                PaymentLinkId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Tax: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Percentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                WorkType: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Title: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Number: z.string().exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        User: z
          .object({
            ActionNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            Email: z.string().exactOptional(),
            ExternalConnections: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    AccessToken: z.string().exactOptional(),
                    AccessTokenSecret: z.string().exactOptional(),
                    Data: z.string().exactOptional(),
                    ExpiresOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ExternalUserId: z.string().exactOptional(),
                    ExternalUsername: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Provider: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            HasBeenOnboarded: z.stringbool().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsLocked: z.stringbool().exactOptional(),
            IsVerified: z.stringbool().exactOptional(),
            KnowledgeNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            LastSeenOn: z.iso.datetime({ offset: true }).exactOptional(),
            Name: z.string().exactOptional(),
            Password: z.string().exactOptional(),
            PasswordSalt: z.string().exactOptional(),
            ReferralPath: z.string().exactOptional(),
            ReferredUsers: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ReferrerKey: z.string().exactOptional(),
            Settings: z
              .object({
                AccountantEmail: z.string().exactOptional(),
                Address: z.string().exactOptional(),
                ApiKey: z.string().exactOptional(),
                ApiSecret: z.string().exactOptional(),
                BackgroundImage: z.string().exactOptional(),
                Bank: z.string().exactOptional(),
                BankAccount: z.string().exactOptional(),
                Cname: z.string().exactOptional(),
                CompanyRegistrationNumber: z.string().exactOptional(),
                Country: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CountryId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Currency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                CurrencySymbol: z.string().exactOptional(),
                DefaultDateFormat: z.string().exactOptional(),
                DefaultDueDateInDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                DoNotTrack: z.stringbool().exactOptional(),
                EnableClientPortal: z.stringbool().exactOptional(),
                EnablePredictiveInvoicing: z.stringbool().exactOptional(),
                EnableRecurringInvoicing: z.stringbool().exactOptional(),
                HasInvoiceLogo: z.stringbool().exactOptional(),
                Iban: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceTemplate: z.enum(['Default', 'Template1', 'Template2']).exactOptional(),
                InvoiceTemplateColorHex: z.string().exactOptional(),
                PhoneNumber: z.string().exactOptional(),
                Profession: z
                  .enum([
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
                  ])
                  .exactOptional(),
                ReceiveSmsNotifications: z.stringbool().exactOptional(),
                ReferralProgram: z.enum(['Enabled', 'Disabled']).exactOptional(),
                StoreCheckoutFields: z
                  .enum(['ShowMinimumRequiredFields', 'ShowAllFields'])
                  .exactOptional(),
                StoreColorHex: z.string().exactOptional(),
                StoreCurrency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreCurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreCustomJavaScript: z.string().exactOptional(),
                StoreDescription: z.string().exactOptional(),
                StoreEmail: z.string().exactOptional(),
                StoreLanguage: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    UiCulture: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreLanguageId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreName: z.string().exactOptional(),
                StorePurchaseEmailMessage: z.string().exactOptional(),
                StorePurchaseThankYouMessage: z.string().exactOptional(),
                StoreTextColorHex: z.string().exactOptional(),
                StoreUrl: z.string().exactOptional(),
                SubscribeToProductEmails: z.stringbool().exactOptional(),
                Swift: z.string().exactOptional(),
                Terms: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                UserSignature: z.string().exactOptional(),
                VatNumber: z.string().exactOptional(),
                YearsOfExperience: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Status: z.enum(['Normal', 'Fraudlent', 'Locked']).exactOptional(),
            SubscriptionPlan: z
              .object({
                CancellatedOn: z.iso.datetime({ offset: true }).exactOptional(),
                CouponCode: z.string().exactOptional(),
                CurrencyCode: z.string().exactOptional(),
                ExternalIdentifier: z.string().exactOptional(),
                Features: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.enum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
                  )
                  .exactOptional(),
                HasDuePayment: z.stringbool().exactOptional(),
                HasDuePaymentSince: z.iso.datetime({ offset: true }).exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Identifier: z.string().exactOptional(),
                IsActive: z.stringbool().exactOptional(),
                IsLifetime: z.stringbool().exactOptional(),
                LastPaymentOn: z.iso.datetime({ offset: true }).exactOptional(),
                MaxClients: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                OnHold: z.stringbool().exactOptional(),
                OrderIdentifier: z.string().exactOptional(),
                Price: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Recurrence: z.enum(['Monthly', 'Yearly']).exactOptional(),
                SaleId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                Status: z
                  .enum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'])
                  .exactOptional(),
                SystemCancelationReason: z.enum(['FailToCaptureFee', 'Fraud']).exactOptional(),
                TrialEndsOn: z.iso.datetime({ offset: true }).exactOptional(),
                TrialNumberOfDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TrialStartsOn: z.iso.datetime({ offset: true }).exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Version: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Type: z
              .enum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator'])
              .exactOptional(),
            Username: z.string().exactOptional(),
            VerifiedOn: z.iso.datetime({ offset: true }).exactOptional(),
            YearsOfExperience: z
              .enum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus'])
              .exactOptional(),
          })
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/paymentlink/uri',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/product/all',
    sValidator(
      'query',
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ProductDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of product to be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/product/details',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ProductCreateApiModelSchema),
    sValidator(
      'form',
      z.object({
        AfterPaymentDescription: z
          .string()
          .meta({ description: 'After payment description' })
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product attachment id' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product attachments' })
          .exactOptional(),
        ButtonCallToAction: z
          .string()
          .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
          .exactOptional(),
        Coupons: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Code: z
                  .string()
                  .meta({ description: 'Coupon to apply in order to get the discount' })
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product coupon id' })
                  .exactOptional(),
                ValidUntil: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Coupon expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product coupons' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Foreign key Currency' })
          .exactOptional(),
        Description: z.string().meta({ description: 'Product description' }).exactOptional(),
        Discounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product discount id' })
                  .exactOptional(),
                Name: z.string().meta({ description: 'Name' }).exactOptional(),
                ValidFrom: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount start date' })
                  .exactOptional(),
                ValidTo: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product discounts' })
          .exactOptional(),
        IsFeatured: z
          .stringbool()
          .meta({ description: 'Indicate that the product is set as featured' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item cost' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'General description' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product item id' })
                  .exactOptional(),
                MinimumQuantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Minimum required quantity in order to buy a work item' })
                  .exactOptional(),
                ReferenceId: z.string().meta({ description: 'Product SKU' }).exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Subtotal amount of product' })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax amount' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key Tax id' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax percentage' })
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Total amount of product' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key work type id' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product items' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this product' })
          .exactOptional(),
        ShippingAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Cost for shipping the product' })
          .exactOptional(),
        ShippingDescription: z
          .string()
          .meta({ description: 'Client instructions for shipping' })
          .exactOptional(),
        Status: z
          .enum(['Active', 'NotAvailable', 'Inactive'])
          .meta({ description: 'Product availability status' })
          .exactOptional(),
        WhatHappensNextDescription: z
          .string()
          .meta({ description: 'What happens next description' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/update',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', ProductUpdateApiModelSchema),
    sValidator(
      'form',
      z.object({
        AfterPaymentDescription: z
          .string()
          .meta({ description: 'After payment description' })
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product attachment id' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product attachments' })
          .exactOptional(),
        ButtonCallToAction: z
          .string()
          .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
          .exactOptional(),
        Coupons: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Code: z
                  .string()
                  .meta({ description: 'Coupon to apply in order to get the discount' })
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product coupon id' })
                  .exactOptional(),
                ValidUntil: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Coupon expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product coupons' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Foreign key Currency' })
          .exactOptional(),
        Description: z.string().meta({ description: 'Product description' }).exactOptional(),
        Discounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product discount id' })
                  .exactOptional(),
                Name: z.string().meta({ description: 'Name' }).exactOptional(),
                ValidFrom: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount start date' })
                  .exactOptional(),
                ValidTo: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product discounts' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Product id' })
          .exactOptional(),
        IsFeatured: z
          .stringbool()
          .meta({ description: 'Indicate that the product is set as featured' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item cost' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'General description' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product item id' })
                  .exactOptional(),
                MinimumQuantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Minimum required quantity in order to buy a work item' })
                  .exactOptional(),
                ReferenceId: z.string().meta({ description: 'Product SKU' }).exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Subtotal amount of product' })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax amount' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key Tax id' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax percentage' })
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Total amount of product' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key work type id' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product items' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this product' })
          .exactOptional(),
        ShippingAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Cost for shipping the product' })
          .exactOptional(),
        ShippingDescription: z
          .string()
          .meta({ description: 'Client instructions for shipping' })
          .exactOptional(),
        Status: z
          .enum(['Active', 'NotAvailable', 'Inactive'])
          .meta({ description: 'Product availability status' })
          .exactOptional(),
        WhatHappensNextDescription: z
          .string()
          .meta({ description: 'What happens next description' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tax/all',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', TaxDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of tax to be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', TaxCreateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
        Percentage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Task percentage. Ex: 18%' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/update',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', TaxUpdateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
        Percentage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Task percentage. Ex: 18%' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/all',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/delete',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', WorkTypeDeleteApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of work type to be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/details',
    sValidator(
      'query',
      z.object({
        workTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/new',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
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
      z.object({
        'queryOptions.query': z.string().exactOptional(),
        'queryOptions.orderBy': z.string().exactOptional(),
        'queryOptions.order': z.enum(['None', 'Asc', 'Desc']).exactOptional(),
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/update',
    sValidator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    sValidator('json', WorkTypeUpdateApiModelSchema),
    sValidator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description: 'Indicates the title of of the work type (Logo design, development...)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
