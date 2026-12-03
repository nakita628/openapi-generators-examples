import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddOnObjectSchema,
  BillableMetricObjectSchema,
  FeatureObjectSchema,
  CouponObjectSchema,
  FeeObjectSchema,
  CustomerObjectSchema,
  CreditNoteExtendedObjectSchema,
  PaymentObjectSchema,
  PaymentRequestObjectSchema,
  WalletObjectSchema,
  CustomerCheckoutUrlSchema,
  InvoiceObjectExtendedSchema,
  OrderFormObjectSchema,
  OrderObjectSchema,
  PaymentReceiptObjectSchema,
  PlanObjectSchema,
  ResolvedAlertObjectSchema,
  TriggeredAlertObjectSchema,
  CustomerIntegrationErrorObjectSchema,
  CustomerPaymentProviderErrorObjectSchema,
  CustomerTaxProviderErrorObjectSchema,
  CustomerViesCheckObjectSchema,
  CreditNotePaymentProviderRefundErrorSchema,
  DunningCampaignFinishedObjectSchema,
  EventErrorsObjectSchema,
  EventsErrorsObjectSchema,
  FeeTaxProviderErrorObjectSchema,
  InvoicePaymentDisputeLostObjectSchema,
  InvoicePaymentFailureObjectSchema,
  IntegrationProviderErrorObjectSchema,
  PaymentProviderErrorObjectSchema,
  PaymentRequestPaymentFailureObjectSchema,
  QuoteWithVersionObjectSchema,
  SubscriptionWithCustomerObjectSchema,
  SubscriptionWithThresholdObjectSchema,
  WalletTransactionObjectExtendedSchema,
  WalletTransactionPaymentFailureObjectSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/add_on_created',
    describeRoute({
      operationId: 'addOnCreated',
      summary: 'A new add-on has been created',
      description: 'A new add-on has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('add_on.created'),
        object_type: v.literal('add_on'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        add_on: AddOnObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/add_on_updated',
    describeRoute({
      operationId: 'addOnUpdated',
      summary: 'An add-on has been updated',
      description: 'An add-on has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('add_on.updated'),
        object_type: v.literal('add_on'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        add_on: AddOnObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/add_on_deleted',
    describeRoute({
      operationId: 'addOnDeleted',
      summary: 'An add-on has been deleted',
      description: 'An add-on has been deleted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('add_on.deleted'),
        object_type: v.literal('add_on'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        add_on: AddOnObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alert_resolved',
    describeRoute({
      operationId: 'alertResolved',
      summary: 'An alert was resolved',
      description:
        'One or more thresholds that had triggered the alert are no longer in alarm.\n\nOnly thresholds with `resolved` in their `notify_on` are announced, and only when Lago recorded an alarm for their code. A threshold that was already in alarm when it was created or opted in is recorded silently, so its first recovery is announced without an earlier `alert.triggered`. Pairing is by threshold code: a threshold replaced by another one with the same code resolves the alarm the first one raised.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('alert.resolved'),
        object_type: v.literal('resolved_alert'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        resolved_alert: ResolvedAlertObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alert_triggered',
    describeRoute({
      operationId: 'alertTriggered',
      summary: 'A new alert was triggered',
      description: 'One or more thresholds defined in the alert were crossed',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('alert.triggered'),
        object_type: v.literal('triggered_alert'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        triggered_alert: TriggeredAlertObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billable_metric_created',
    describeRoute({
      operationId: 'billableMetricCreated',
      summary: 'A new billable metric has been created',
      description: 'A new billable metric has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('billable_metric.created'),
        object_type: v.literal('billable_metric'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        billable_metric: BillableMetricObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billable_metric_updated',
    describeRoute({
      operationId: 'billableMetricUpdated',
      summary: 'A billable metric has been updated',
      description: 'A billable metric has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('billable_metric.updated'),
        object_type: v.literal('billable_metric'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        billable_metric: BillableMetricObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billable_metric_deleted',
    describeRoute({
      operationId: 'billableMetricDeleted',
      summary: 'A billable metric has been deleted',
      description: 'A billable metric has been deleted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('billable_metric.deleted'),
        object_type: v.literal('billable_metric'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        billable_metric: BillableMetricObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_created',
    describeRoute({
      operationId: 'customerCreated',
      summary: 'A new customer has been created',
      description: 'A new customer has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.created'),
        object_type: v.literal('customer'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        customer: CustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_updated',
    describeRoute({
      operationId: 'customerUpdated',
      summary: 'A customer has been updated',
      description: 'A customer has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.updated'),
        object_type: v.literal('customer'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        customer: CustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_accounting_provider_created',
    describeRoute({
      operationId: 'customerAccountingProviderCreated',
      summary: 'A customer was created on an accounting integration',
      description: 'A customer was created on an accounting integration',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.accounting_provider_created'),
        object_type: v.literal('customer'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        customer: CustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_accounting_provider_error',
    describeRoute({
      operationId: 'customerAccountingProviderError',
      summary: 'An error was encountered while syncing a customer to an accounting provider',
      description: 'An error was encountered while syncing a customer to an accounting provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.accounting_provider_error'),
        object_type: v.literal('accounting_provider_customer_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        accounting_provider_customer_error: CustomerIntegrationErrorObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_crm_provider_created',
    describeRoute({
      operationId: 'customerCrmProviderCreated',
      summary: 'A customer has been created in the CRM provider',
      description: 'A customer has been created in the CRM provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.crm_provider_created'),
        object_type: v.literal('customer'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        customer: CustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_crm_provider_error',
    describeRoute({
      operationId: 'customerCrmProviderError',
      summary: 'An error was encountered while syncing a customer to a CRM provider',
      description: 'An error was encountered while syncing a customer to a CRM provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.crm_provider_error'),
        object_type: v.literal('crm_provider_customer_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        crm_provider_customer_error: CustomerIntegrationErrorObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_payment_provider_created',
    describeRoute({
      operationId: 'customerPaymentProviderCreated',
      summary: 'A customer has been created on a payment provider',
      description: 'A customer has been created on a payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.payment_provider_created'),
        object_type: v.literal('customer'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        customer: CustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_payment_provider_error',
    describeRoute({
      operationId: 'customerPaymentProviderError',
      summary: 'An error was encountered while syncing a customer to a payment provider',
      description: 'An error was encountered while syncing a customer to a payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.payment_provider_error'),
        object_type: v.literal('payment_provider_customer_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_provider_customer_error: CustomerPaymentProviderErrorObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_checkout_url_generated',
    describeRoute({
      operationId: 'customerCheckoutUrlGenerated',
      summary: 'A checkout URL was generated for a customer',
      description: 'A checkout URL was generated for a customer',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.checkout_url_generated'),
        object_type: v.literal('payment_provider_customer_checkout_url'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_provider_customer_checkout_url: CustomerCheckoutUrlSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_tax_provider_error',
    describeRoute({
      operationId: 'customerTaxProviderError',
      summary: 'An error was encountered while fetching taxes for a customer on a tax provider',
      description: 'An error was encountered while fetching taxes for a customer on a tax provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.tax_provider_error'),
        object_type: v.literal('tax_provider_customer_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        tax_provider_customer_error: CustomerTaxProviderErrorObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_vies_check',
    describeRoute({
      operationId: 'customerViesCheck',
      summary: 'VIES VAT number has been checked for a customer',
      description: 'VIES VAT number has been checked for a customer',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('customer.vies_check'),
        object_type: v.literal('customer'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        customer: CustomerViesCheckObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_note_created',
    describeRoute({
      operationId: 'creditNoteCreated',
      summary: 'A new credit note has been created',
      description: 'A new credit note has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('credit_note.created'),
        object_type: v.literal('credit_note'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        credit_note: CreditNoteExtendedObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_note_generated',
    describeRoute({
      operationId: 'creditNoteGenerated',
      summary: 'A new credit note PDF has been generated',
      description: 'A new credit note PDF has been generated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('credit_note.generated'),
        object_type: v.literal('credit_note'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        credit_note: CreditNoteExtendedObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit_note_provider_refund_failure',
    describeRoute({
      operationId: 'creditNoteProviderRefundFailure',
      summary: 'The refund of a credit note has failed on a payment provider',
      description: 'The refund of a credit note has failed on a payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('credit_note.refund_failure'),
        object_type: v.literal('credit_note_payment_provider_refund_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        credit_note_payment_provider_refund_error: CreditNotePaymentProviderRefundErrorSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_created',
    describeRoute({
      operationId: 'couponCreated',
      summary: 'A new coupon has been created',
      description: 'A new coupon has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('coupon.created'),
        object_type: v.literal('coupon'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        coupon: CouponObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_updated',
    describeRoute({
      operationId: 'couponUpdated',
      summary: 'A coupon has been updated',
      description: 'A coupon has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('coupon.updated'),
        object_type: v.literal('coupon'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        coupon: CouponObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_deleted',
    describeRoute({
      operationId: 'couponDeleted',
      summary: 'A coupon has been deleted',
      description: 'A coupon has been deleted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('coupon.deleted'),
        object_type: v.literal('coupon'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        coupon: CouponObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupon_terminated',
    describeRoute({
      operationId: 'couponTerminated',
      summary: 'A coupon has been terminated',
      description: 'A coupon has been terminated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('coupon.terminated'),
        object_type: v.literal('coupon'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        coupon: CouponObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dunning_campaign_finished',
    describeRoute({
      operationId: 'dunningCampaignFinished',
      summary: 'The dunning campaign has been completed for a customer',
      description: 'The dunning campaign has been completed for a customer',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('dunning_campaign.finished'),
        object_type: v.literal('dunning_campaign'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        dunning_campaign: DunningCampaignFinishedObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_error',
    describeRoute({
      deprecated: true,
      operationId: 'eventError',
      summary: 'An error has been detected on an event',
      description: 'An error has been detected on an event',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('event.error'),
        object_type: v.literal('event_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        event_error: EventErrorsObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events_errors',
    describeRoute({
      operationId: 'eventsErrors',
      summary: 'Errors were encountered while post-processing some events',
      description: 'Errors were encountered while post-processing some events',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('events.errors'),
        object_type: v.literal('events_errors'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        events_errors: EventsErrorsObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_created',
    describeRoute({
      operationId: 'featureCreated',
      summary: 'A new feature has been created',
      description: 'A new feature has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('feature.created'),
        object_type: v.literal('feature'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        feature: FeatureObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_updated',
    describeRoute({
      operationId: 'featureUpdated',
      summary: 'A feature has been updated',
      description: 'A feature has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('feature.updated'),
        object_type: v.literal('feature'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        feature: FeatureObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature_deleted',
    describeRoute({
      operationId: 'featureDeleted',
      summary: 'A feature has been deleted',
      description: 'A feature has been deleted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('feature.deleted'),
        object_type: v.literal('feature'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        feature: FeatureObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fee_created',
    describeRoute({
      operationId: 'feeCreated',
      summary: 'A pay in advance fee has been created',
      description: 'A pay in advance fee has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('fee.created'),
        object_type: v.literal('fee'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        fee: FeeObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fee_tax_provider_error',
    describeRoute({
      deprecated: true,
      operationId: 'feeTaxProviderError',
      summary: 'An error was encountered while fetching taxes for a fee on a tax provider',
      description: 'An error was encountered while fetching taxes for a fee on a tax provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('fee.tax_provider_error'),
        object_type: v.literal('tax_provider_fee_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        tax_provider_fee_error: FeeTaxProviderErrorObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_created',
    describeRoute({
      operationId: 'invoiceCreated',
      summary: 'A new invoice has been emitted',
      description: 'A new invoice has been emitted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.created'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_one_off_created',
    describeRoute({
      operationId: 'invoiceOneOffCreated',
      summary: 'A new one off invoice has been emitted',
      description: 'A new one off invoice has been emitted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.one_off_created'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_paid_credit_added',
    describeRoute({
      operationId: 'invoicePaidCreditAdded',
      summary: 'A new prepaid credit invoice has been emitted',
      description: 'A new prepaid credit invoice has been emitted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.paid_credit_added'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_generated',
    describeRoute({
      operationId: 'invoiceGenerated',
      summary: 'A new invoice PDF has been generated',
      description: 'A new invoice PDF has been generated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.generated'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_drafted',
    describeRoute({
      operationId: 'invoiceDrafted',
      summary: 'A new draft invoice has been emitted',
      description: 'A new draft invoice has been emitted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.drafted'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_ready_to_finalize',
    describeRoute({
      operationId: 'invoiceReadyToFinalize',
      summary: 'A draft invoice is ready to be finalized',
      description:
        'A draft invoice is ready to be finalized (taxes are resolved). Sent when the draft invoice is created if no tax provider call is pending, or once the tax provider has returned taxes for the draft invoice.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.ready_to_finalize'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_voided',
    describeRoute({
      operationId: 'invoiceVoided',
      summary: 'An invoice has been voided',
      description: 'An invoice has been voided',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.voided'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_deleted',
    describeRoute({
      operationId: 'invoiceDeleted',
      summary: 'A draft invoice has been deleted',
      description: 'A draft invoice has been deleted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.deleted'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_payment_dispute_lost',
    describeRoute({
      operationId: 'invoicePaymentDisputeLost',
      summary: 'A payment dispute has been lost for an invoice payment',
      description: 'A payment dispute has been lost for an invoice payment',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.payment_dispute_lost'),
        object_type: v.literal('payment_dispute_lost'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_dispute_lost: InvoicePaymentDisputeLostObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_payment_status_updated',
    describeRoute({
      operationId: 'invoicePaymentStatusUpdated',
      summary: 'The payment status of an invoice has been updated',
      description: 'The payment status of an invoice has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.payment_status_updated'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_payment_overdue',
    describeRoute({
      operationId: 'invoicePaymentOverdue',
      summary: 'An invoice payment is overdue',
      description: 'An invoice payment is overdue',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.payment_overdue'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_payment_failure',
    describeRoute({
      operationId: 'invoicePaymentFailure',
      summary: 'A payment attempt for an invoice has failed on a payment provider',
      description: 'A payment attempt for an invoice has failed on a payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.payment_failure'),
        object_type: v.literal('payment_provider_invoice_payment_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_provider_invoice_payment_error: InvoicePaymentFailureObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoice_resynced',
    describeRoute({
      operationId: 'invoiceResynced',
      summary: 'An invoice has been resynced with Salesforce',
      description: 'An invoice has been resynced with Salesforce',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('invoice.resynced'),
        object_type: v.literal('invoice'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_provider_error',
    describeRoute({
      operationId: 'integrationProviderError',
      summary: 'An error was encountered while processing data on an integration',
      description: 'An error was encountered while processing data on an integration',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('integration.provider_error'),
        object_type: v.literal('provider_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        provider_error: IntegrationProviderErrorObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_created',
    describeRoute({
      operationId: 'orderCreated',
      summary: 'An order has been created from a signed order form',
      description:
        'An order has been created from a signed order form. It always follows an `order_form.signed` event, emitted in the same transaction.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('order.created'),
        object_type: v.literal('order'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        order: OrderObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_executed',
    describeRoute({
      operationId: 'orderExecuted',
      summary: 'An order has been executed',
      description:
        'An order has been carried out, and what it produced is listed in `execution_record`. For an `execute_in_lago` order that means the subscriptions, coupons, wallets or one-off invoice the quote described; an `order_only` order records the mode and the timestamp alone.\nIt is emitted on success only: a failed attempt is rolled back and leaves the order in the `failed` status with the reasons in `execution_record.errors`, without emitting anything.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('order.executed'),
        object_type: v.literal('order'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        order: OrderObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_form_created',
    describeRoute({
      operationId: 'orderFormCreated',
      summary: 'An order form has been generated from an approved quote',
      description:
        "An order form has been generated from an approved quote version, and is now waiting for the customer's signature. It always follows a `quote.approved` event, emitted in the same transaction.\nThis is a premium feature.",
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('order_form.created'),
        object_type: v.literal('order_form'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        order_form: OrderFormObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_form_signed',
    describeRoute({
      operationId: 'orderFormSigned',
      summary: 'An order form has been marked as signed',
      description:
        'An order form has been marked as signed. An order is created from it in the same transaction, so an `order.created` event follows.\nThis is a premium feature.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('order_form.signed'),
        object_type: v.literal('order_form'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        order_form: OrderFormObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_form_expired',
    describeRoute({
      operationId: 'orderFormExpired',
      summary: 'An order form has expired',
      description:
        "An order form reached its `expires_at` without being signed, and is no longer actionable. Expiry is detected by an hourly job comparing calendar dates in the customer's timezone, falling back to the billing entity's and then to UTC, so the event is emitted during the day the order form expires rather than at the exact `expires_at` time. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_expired` reason follows.\nThis is a premium feature.",
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('order_form.expired'),
        object_type: v.literal('order_form'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        order_form: OrderFormObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_form_voided',
    describeRoute({
      operationId: 'orderFormVoided',
      summary: 'An order form has been voided',
      description:
        'An order form has been voided before being signed. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_voided` reason follows.\nThis is a premium feature.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('order_form.voided'),
        object_type: v.literal('order_form'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        order_form: OrderFormObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_requires_action',
    describeRoute({
      operationId: 'paymentRequiresAction',
      summary: 'An action is required to process a payment',
      description: 'An action is required to process a payment',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment.requires_action'),
        object_type: v.literal('payment'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment: PaymentObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_succeeded',
    describeRoute({
      operationId: 'paymentSucceeded',
      summary: 'A payment has been successfully processed',
      description: 'A payment has been successfully processed by the payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment.succeeded'),
        object_type: v.literal('payment'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment: PaymentObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_provider_error',
    describeRoute({
      operationId: 'paymentProviderError',
      summary: 'An error was raised by a payment provider',
      description: 'An error was raised by a payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment_provider.error'),
        object_type: v.literal('payment_provider_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_provider_error: PaymentProviderErrorObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_receipt_created',
    describeRoute({
      operationId: 'paymentReceiptCreated',
      summary: 'A new payment receipt has been created',
      description: 'A new payment receipt has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment_receipt.created'),
        object_type: v.literal('payment_receipt'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_receipt: PaymentReceiptObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_receipt_generated',
    describeRoute({
      operationId: 'paymentReceiptGenerated',
      summary: 'The PDF of a payment receipt has been generated',
      description: 'The PDF of a payment receipt has been generated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment_receipt.generated'),
        object_type: v.literal('payment_receipt'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_receipt: PaymentReceiptObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_request_created',
    describeRoute({
      operationId: 'paymentRequestCreated',
      summary: 'A new payment request has been created',
      description: 'A new payment request has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment_request.created'),
        object_type: v.literal('payment_request'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_request: PaymentRequestObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_request_payment_failure',
    describeRoute({
      operationId: 'paymentRequestPaymentFailure',
      summary: 'A payment attempt for a payment request has failed on a payment provider',
      description: 'A payment attempt for a payment request has failed on a payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment_request.payment_failure'),
        object_type: v.literal('payment_provider_payment_request_payment_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_provider_payment_request_payment_error: PaymentRequestPaymentFailureObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_request_payment_status_updated',
    describeRoute({
      operationId: 'paymentRequestPaymentStatusUpdated',
      summary: 'The payment status of a payment request has been updated',
      description: 'The payment status of a payment request has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('payment_request.payment_status_updated'),
        object_type: v.literal('payment_request'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_request: PaymentRequestObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plan_created',
    describeRoute({
      operationId: 'planCreated',
      summary: 'A new plan has been created',
      description: 'A new plan has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('plan.created'),
        object_type: v.literal('plan'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        plan: PlanObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plan_updated',
    describeRoute({
      operationId: 'planUpdated',
      summary: 'A plan has been updated',
      description: 'A plan has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('plan.updated'),
        object_type: v.literal('plan'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        plan: PlanObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plan_deleted',
    describeRoute({
      operationId: 'planDeleted',
      summary: 'A plan has been deleted',
      description: 'A plan has been deleted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('plan.deleted'),
        object_type: v.literal('plan'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        plan: PlanObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_created',
    describeRoute({
      operationId: 'quoteCreated',
      summary: 'A new quote has been created',
      description:
        'A new quote has been created. The payload names the initial `draft` version of the quote, numbered 1.\nThis is a premium feature.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('quote.created'),
        object_type: v.literal('quote'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        quote: QuoteWithVersionObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_approved',
    describeRoute({
      operationId: 'quoteApproved',
      summary: 'A quote has been approved',
      description:
        'A version of a quote has been approved. An order form is generated from it in the same transaction, so an `order_form.created` event follows.\nThis is a premium feature.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('quote.approved'),
        object_type: v.literal('quote'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        quote: QuoteWithVersionObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_voided',
    describeRoute({
      operationId: 'quoteVoided',
      summary: 'A quote has been voided',
      description:
        'A version of a quote has been voided. It is emitted whichever way the version was voided, so read `version.void_reason` to tell them apart: `manual` for an explicit void, `superseded` when the version was cloned into a new draft, `cascade_of_expired` or `cascade_of_voided` when the order form generated from it expired or was voided.\nThis is a premium feature.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('quote.voided'),
        object_type: v.literal('quote'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        quote: QuoteWithVersionObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_terminated',
    describeRoute({
      operationId: 'subscriptionTerminated',
      summary: 'A subscription has been terminated',
      description: 'A subscription has been terminated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.terminated'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_incomplete',
    describeRoute({
      operationId: 'subscriptionIncomplete',
      summary: 'A subscription is incomplete and waiting for payment',
      description:
        'A payment-gated subscription has been created in the `incomplete` state and is waiting for the gating payment to succeed before it is activated.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.incomplete'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_canceled',
    describeRoute({
      operationId: 'subscriptionCanceled',
      summary: 'A subscription has been canceled',
      description:
        'A subscription has been canceled before its activation. For payment-gated subscriptions this happens when the gating payment fails or the activation rule expires, in which case the `cancellation_reason` field is set.',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.canceled'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_started',
    describeRoute({
      operationId: 'subscriptionStarted',
      summary: 'A subscription has started',
      description: 'A subscription has started',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.started'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_updated',
    describeRoute({
      operationId: 'subscriptionUpdated',
      summary: 'A subscription has been updated',
      description: 'A subscription has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.updated'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_termination_alert',
    describeRoute({
      operationId: 'subscriptionTerminationAlert',
      summary: 'A subscription will be terminated in the future',
      description: 'A subscription will be terminated in the future',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.termination_alert'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_trial_ended',
    describeRoute({
      operationId: 'subscriptionTrialEnded',
      summary: 'A subscription trial period has ended',
      description: 'A subscription trial period has ended',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.trial_ended'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription_usage_threshold_reached',
    describeRoute({
      operationId: 'subscriptionUsageThresholdReached',
      summary: 'A usage threshold has been reached by a subscription',
      description: 'A usage threshold has been reached by a subscription',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('subscription.usage_threshold_reached'),
        object_type: v.literal('subscription'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        subscription: SubscriptionWithThresholdObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_created',
    describeRoute({
      operationId: 'walletCreated',
      summary: 'A new wallet has been created',
      description: 'A new wallet has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('wallet.created'),
        object_type: v.literal('wallet'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        wallet: WalletObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_updated',
    describeRoute({
      operationId: 'walletUpdated',
      summary: 'A wallet has been updated',
      description: 'A wallet has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('wallet.updated'),
        object_type: v.literal('wallet'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        wallet: WalletObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_terminated',
    describeRoute({
      operationId: 'walletTerminated',
      summary: 'A wallet has been terminated',
      description: 'A wallet has been terminated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('wallet.terminated'),
        object_type: v.literal('wallet'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        wallet: WalletObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_depleted_ongoing_balance',
    describeRoute({
      operationId: 'walletDepletedOngoingBalance',
      summary: 'The balance of a wallet has been depleted',
      description: 'The balance of a wallet has been depleted',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('wallet.depleted_ongoing_balance'),
        object_type: v.literal('wallet'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        wallet: WalletObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_transaction_created',
    describeRoute({
      operationId: 'walletTransactionCreated',
      summary: 'A new wallet transaction has been created',
      description: 'A new wallet transaction has been created',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('wallet_transaction.created'),
        object_type: v.literal('wallet_transaction'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        wallet_transaction: WalletTransactionObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_transaction_updated',
    describeRoute({
      operationId: 'walletTransactionUpdated',
      summary: 'A wallet transaction has been updated',
      description: 'A wallet transaction has been updated',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('wallet_transaction.updated'),
        object_type: v.literal('wallet_transaction'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        wallet_transaction: WalletTransactionObjectExtendedSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_transaction_payment_failure',
    describeRoute({
      operationId: 'walletTransactionPaymentFailure',
      summary: 'A payment attempt for a wallet transaction has failed on a payment provider',
      description: 'A payment attempt for a wallet transaction has failed on a payment provider',
      responses: {
        '200': {
          description: 'Return a 200 status to indicate that the data was received successfully',
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-lago-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
          'x-lago-signature-algorithm': v.pipe(
            v.picklist(['jwt', 'hmac']),
            v.metadata({ examples: ['hmac'] }),
          ),
          'x-lago-unique-key': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-id': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          'webhook-timestamp': v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.metadata({ examples: ['1651222791'] }),
          ),
          'webhook-signature': v.pipe(
            v.pipe(v.string(), v.regex(/^v1,/)),
            v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        webhook_type: v.literal('wallet_transaction.payment_failure'),
        object_type: v.literal('payment_provider_wallet_transaction_payment_error'),
        organization_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier of the organization, created by Lago.'),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        payment_provider_wallet_transaction_payment_error:
          WalletTransactionPaymentFailureObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
