import { Elysia, t } from 'elysia'
import {
  AdditionalOptionSchema,
  AmountSchema,
  ContactSchema,
  ContactAddressSchema,
  CreateShipmentFromQuoteRequestSchema,
  DimensionsSchema,
  OrderSchema,
  PackageSpecificationSchema,
  PhoneNumberSchema,
  PurchasedRateSchema,
  ShipmentSchema,
  ShipmentCancellationSchema,
  WeightSchema,
} from '../../components/schemas'
import { ShipmentModel } from './model'

export const shipment = new Elysia()
  .model({
    AdditionalOption: AdditionalOptionSchema,
    Amount: AmountSchema,
    Contact: ContactSchema,
    ContactAddress: ContactAddressSchema,
    CreateShipmentFromQuoteRequest: CreateShipmentFromQuoteRequestSchema,
    Dimensions: DimensionsSchema,
    Order: OrderSchema,
    PackageSpecification: PackageSpecificationSchema,
    PhoneNumber: PhoneNumberSchema,
    PurchasedRate: PurchasedRateSchema,
    Shipment: ShipmentSchema,
    ShipmentCancellation: ShipmentCancellationSchema,
    Weight: WeightSchema,
  })
  .post('/shipment/create_from_shipping_quote', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateShipmentFromQuoteRequest',
    response: { 201: 'Shipment', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['shipment'],
      description:
        'This method creates a "shipment" based on the <b>shippingQuoteId</b> and <b>rateId</b> values supplied in the request. The rate identified by the <b>rateId</b> value specifies the carrier and service for the package shipment, and the rate ID must be contained in the shipping quote identified by the <b>shippingQuoteId</b> value. Call <b>createShippingQuote</b> to retrieve a set of live shipping rates.  <br><br>When you create a shipment, eBay generates a shipping label that you can download and use to ship your package.  <br><br>In a <b>createFromShippingQuote</b> request, sellers can include a list of shipping options they want to add to the base service quoted in the selected rate. The list of available shipping options is specific to each quoted rate and if available, the options are listed in the rate container of the of the shipping quote.  <br><br>In addition to a configurable return-to location and other details about the shipment, the response to this method includes:  <ul><li>The shipping carrier and service to be used for the package shipment</li> <li>A list of selected shipping options, if any</li> <li>The shipment tracking number</li> <li>The total shipping cost (the sum cost of the base shipping service and any added options)</li></ul> When you create a shipment, your billing agreement account is charged the sum of the <b>baseShippingCost</b> and the total cost of any additional shipping options you might have selected. Use the URL returned in <b>labelDownloadUrl</b> field, or call <b>downloadLabelFile</b> with the <b>shipmentId</b> value from the response, to download a shipping label for your package. <p class="tablenote"><b>Important!</b> Sellers must set up their payment method with eBay before they can use this method to create a shipment and the associated shipping label.</p>',
      operationId: 'createFromShippingQuote',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.logistics'] }],
    },
  })
  .get('/shipment/:shipmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentModel.getShipmentParams,
    response: { 200: 'Shipment', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['shipment'],
      description:
        'This method retrieves the shipment details for the specified shipment ID. Call <b>createFromShippingQuote</b> to generate a shipment ID.',
      operationId: 'getShipment',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.logistics'] }],
    },
  })
  .post('/shipment/:shipmentId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentModel.cancelShipmentParams,
    response: { 200: 'Shipment', 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['shipment'],
      description:
        "This method cancels the shipment associated with the specified shipment ID and the associated shipping label is deleted. When you cancel a shipment, the <b>totalShippingCost</b> of the canceled shipment is refunded to the account established by the user's billing agreement.  <br><br>Note that you cannot cancel a shipment if you have used the associated shipping label.",
      operationId: 'cancelShipment',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.logistics'] }],
    },
  })
  .get('/shipment/:shipmentId/download_label_file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentModel.downloadLabelFileParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['shipment'],
      description:
        'This method returns the shipping label file that was generated for the <b>shipmentId</b> value specified in the request. Call <b>createFromShippingQuote</b> to generate a shipment ID.  <br><br>Use the <code>Accept</code> HTTP header to specify the format of the returned file. The default file format is a PDF file. <!-- Are other options available? -->',
      operationId: 'downloadLabelFile',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.logistics'] }],
    },
  })
