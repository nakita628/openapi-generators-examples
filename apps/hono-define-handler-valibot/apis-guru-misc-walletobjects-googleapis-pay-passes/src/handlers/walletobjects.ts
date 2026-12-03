import { Hono } from 'hono'
import {
  getWalletobjectsV1EventTicketClassHandler,
  postWalletobjectsV1EventTicketClassHandler,
  getWalletobjectsV1EventTicketClassResourceIdHandler,
  putWalletobjectsV1EventTicketClassResourceIdHandler,
  patchWalletobjectsV1EventTicketClassResourceIdHandler,
  postWalletobjectsV1EventTicketClassResourceIdAddMessageHandler,
  getWalletobjectsV1EventTicketObjectHandler,
  postWalletobjectsV1EventTicketObjectHandler,
  getWalletobjectsV1EventTicketObjectResourceIdHandler,
  putWalletobjectsV1EventTicketObjectResourceIdHandler,
  patchWalletobjectsV1EventTicketObjectResourceIdHandler,
  postWalletobjectsV1EventTicketObjectResourceIdAddMessageHandler,
  postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsHandler,
  getWalletobjectsV1FlightClassHandler,
  postWalletobjectsV1FlightClassHandler,
  getWalletobjectsV1FlightClassResourceIdHandler,
  putWalletobjectsV1FlightClassResourceIdHandler,
  patchWalletobjectsV1FlightClassResourceIdHandler,
  postWalletobjectsV1FlightClassResourceIdAddMessageHandler,
  getWalletobjectsV1FlightObjectHandler,
  postWalletobjectsV1FlightObjectHandler,
  getWalletobjectsV1FlightObjectResourceIdHandler,
  putWalletobjectsV1FlightObjectResourceIdHandler,
  patchWalletobjectsV1FlightObjectResourceIdHandler,
  postWalletobjectsV1FlightObjectResourceIdAddMessageHandler,
  getWalletobjectsV1GenericClassHandler,
  postWalletobjectsV1GenericClassHandler,
  getWalletobjectsV1GenericClassResourceIdHandler,
  putWalletobjectsV1GenericClassResourceIdHandler,
  patchWalletobjectsV1GenericClassResourceIdHandler,
  getWalletobjectsV1GenericObjectHandler,
  postWalletobjectsV1GenericObjectHandler,
  getWalletobjectsV1GenericObjectResourceIdHandler,
  putWalletobjectsV1GenericObjectResourceIdHandler,
  patchWalletobjectsV1GenericObjectResourceIdHandler,
  getWalletobjectsV1GiftCardClassHandler,
  postWalletobjectsV1GiftCardClassHandler,
  getWalletobjectsV1GiftCardClassResourceIdHandler,
  putWalletobjectsV1GiftCardClassResourceIdHandler,
  patchWalletobjectsV1GiftCardClassResourceIdHandler,
  postWalletobjectsV1GiftCardClassResourceIdAddMessageHandler,
  getWalletobjectsV1GiftCardObjectHandler,
  postWalletobjectsV1GiftCardObjectHandler,
  getWalletobjectsV1GiftCardObjectResourceIdHandler,
  putWalletobjectsV1GiftCardObjectResourceIdHandler,
  patchWalletobjectsV1GiftCardObjectResourceIdHandler,
  postWalletobjectsV1GiftCardObjectResourceIdAddMessageHandler,
  getWalletobjectsV1IssuerHandler,
  postWalletobjectsV1IssuerHandler,
  getWalletobjectsV1IssuerResourceIdHandler,
  putWalletobjectsV1IssuerResourceIdHandler,
  patchWalletobjectsV1IssuerResourceIdHandler,
  postWalletobjectsV1JwtHandler,
  getWalletobjectsV1LoyaltyClassHandler,
  postWalletobjectsV1LoyaltyClassHandler,
  getWalletobjectsV1LoyaltyClassResourceIdHandler,
  putWalletobjectsV1LoyaltyClassResourceIdHandler,
  patchWalletobjectsV1LoyaltyClassResourceIdHandler,
  postWalletobjectsV1LoyaltyClassResourceIdAddMessageHandler,
  getWalletobjectsV1LoyaltyObjectHandler,
  postWalletobjectsV1LoyaltyObjectHandler,
  getWalletobjectsV1LoyaltyObjectResourceIdHandler,
  putWalletobjectsV1LoyaltyObjectResourceIdHandler,
  patchWalletobjectsV1LoyaltyObjectResourceIdHandler,
  postWalletobjectsV1LoyaltyObjectResourceIdAddMessageHandler,
  postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsHandler,
  getWalletobjectsV1OfferClassHandler,
  postWalletobjectsV1OfferClassHandler,
  getWalletobjectsV1OfferClassResourceIdHandler,
  putWalletobjectsV1OfferClassResourceIdHandler,
  patchWalletobjectsV1OfferClassResourceIdHandler,
  postWalletobjectsV1OfferClassResourceIdAddMessageHandler,
  getWalletobjectsV1OfferObjectHandler,
  postWalletobjectsV1OfferObjectHandler,
  getWalletobjectsV1OfferObjectResourceIdHandler,
  putWalletobjectsV1OfferObjectResourceIdHandler,
  patchWalletobjectsV1OfferObjectResourceIdHandler,
  postWalletobjectsV1OfferObjectResourceIdAddMessageHandler,
  getWalletobjectsV1PermissionsResourceIdHandler,
  putWalletobjectsV1PermissionsResourceIdHandler,
  postWalletobjectsV1PrivateContentUploadPrivateDataHandler,
  postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageHandler,
  postWalletobjectsV1SmartTapHandler,
  getWalletobjectsV1TransitClassHandler,
  postWalletobjectsV1TransitClassHandler,
  getWalletobjectsV1TransitClassResourceIdHandler,
  putWalletobjectsV1TransitClassResourceIdHandler,
  patchWalletobjectsV1TransitClassResourceIdHandler,
  postWalletobjectsV1TransitClassResourceIdAddMessageHandler,
  getWalletobjectsV1TransitObjectHandler,
  postWalletobjectsV1TransitObjectHandler,
  getWalletobjectsV1TransitObjectResourceIdHandler,
  putWalletobjectsV1TransitObjectResourceIdHandler,
  patchWalletobjectsV1TransitObjectResourceIdHandler,
  postWalletobjectsV1TransitObjectResourceIdAddMessageHandler,
} from '../routes'

export const walletobjectsHandler = new Hono()
  .get(
    '/walletobjects/v1/eventTicketClass',
    getWalletobjectsV1EventTicketClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/eventTicketClass',
    postWalletobjectsV1EventTicketClassHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/eventTicketClass/:resourceId',
    getWalletobjectsV1EventTicketClassResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/eventTicketClass/:resourceId',
    putWalletobjectsV1EventTicketClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/eventTicketClass/:resourceId',
    patchWalletobjectsV1EventTicketClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/eventTicketClass/:resourceId/addMessage',
    postWalletobjectsV1EventTicketClassResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/eventTicketObject',
    getWalletobjectsV1EventTicketObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/eventTicketObject',
    postWalletobjectsV1EventTicketObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/eventTicketObject/:resourceId',
    getWalletobjectsV1EventTicketObjectResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/eventTicketObject/:resourceId',
    putWalletobjectsV1EventTicketObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/eventTicketObject/:resourceId',
    patchWalletobjectsV1EventTicketObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/eventTicketObject/:resourceId/addMessage',
    postWalletobjectsV1EventTicketObjectResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/walletobjects/v1/eventTicketObject/:resourceId/modifyLinkedOfferObjects',
    postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/flightClass',
    getWalletobjectsV1FlightClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/flightClass',
    postWalletobjectsV1FlightClassHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/flightClass/:resourceId',
    getWalletobjectsV1FlightClassResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/flightClass/:resourceId',
    putWalletobjectsV1FlightClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/flightClass/:resourceId',
    patchWalletobjectsV1FlightClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/flightClass/:resourceId/addMessage',
    postWalletobjectsV1FlightClassResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/flightObject',
    getWalletobjectsV1FlightObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/flightObject',
    postWalletobjectsV1FlightObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/flightObject/:resourceId',
    getWalletobjectsV1FlightObjectResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/flightObject/:resourceId',
    putWalletobjectsV1FlightObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/flightObject/:resourceId',
    patchWalletobjectsV1FlightObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/flightObject/:resourceId/addMessage',
    postWalletobjectsV1FlightObjectResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/genericClass',
    getWalletobjectsV1GenericClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/genericClass',
    postWalletobjectsV1GenericClassHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/genericClass/:resourceId',
    getWalletobjectsV1GenericClassResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/genericClass/:resourceId',
    putWalletobjectsV1GenericClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/genericClass/:resourceId',
    patchWalletobjectsV1GenericClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/genericObject',
    getWalletobjectsV1GenericObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/genericObject',
    postWalletobjectsV1GenericObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/genericObject/:resourceId',
    getWalletobjectsV1GenericObjectResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/genericObject/:resourceId',
    putWalletobjectsV1GenericObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/genericObject/:resourceId',
    patchWalletobjectsV1GenericObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/giftCardClass',
    getWalletobjectsV1GiftCardClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/giftCardClass',
    postWalletobjectsV1GiftCardClassHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/giftCardClass/:resourceId',
    getWalletobjectsV1GiftCardClassResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/giftCardClass/:resourceId',
    putWalletobjectsV1GiftCardClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/giftCardClass/:resourceId',
    patchWalletobjectsV1GiftCardClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/giftCardClass/:resourceId/addMessage',
    postWalletobjectsV1GiftCardClassResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/giftCardObject',
    getWalletobjectsV1GiftCardObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/giftCardObject',
    postWalletobjectsV1GiftCardObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/giftCardObject/:resourceId',
    getWalletobjectsV1GiftCardObjectResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/giftCardObject/:resourceId',
    putWalletobjectsV1GiftCardObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/giftCardObject/:resourceId',
    patchWalletobjectsV1GiftCardObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/giftCardObject/:resourceId/addMessage',
    postWalletobjectsV1GiftCardObjectResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/issuer',
    getWalletobjectsV1IssuerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/issuer',
    postWalletobjectsV1IssuerHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/issuer/:resourceId',
    getWalletobjectsV1IssuerResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/issuer/:resourceId',
    putWalletobjectsV1IssuerResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/issuer/:resourceId',
    patchWalletobjectsV1IssuerResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/jwt',
    postWalletobjectsV1JwtHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/loyaltyClass',
    getWalletobjectsV1LoyaltyClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/loyaltyClass',
    postWalletobjectsV1LoyaltyClassHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/loyaltyClass/:resourceId',
    getWalletobjectsV1LoyaltyClassResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/loyaltyClass/:resourceId',
    putWalletobjectsV1LoyaltyClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/loyaltyClass/:resourceId',
    patchWalletobjectsV1LoyaltyClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/loyaltyClass/:resourceId/addMessage',
    postWalletobjectsV1LoyaltyClassResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/loyaltyObject',
    getWalletobjectsV1LoyaltyObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/loyaltyObject',
    postWalletobjectsV1LoyaltyObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/loyaltyObject/:resourceId',
    getWalletobjectsV1LoyaltyObjectResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/loyaltyObject/:resourceId',
    putWalletobjectsV1LoyaltyObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/loyaltyObject/:resourceId',
    patchWalletobjectsV1LoyaltyObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/loyaltyObject/:resourceId/addMessage',
    postWalletobjectsV1LoyaltyObjectResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/walletobjects/v1/loyaltyObject/:resourceId/modifyLinkedOfferObjects',
    postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/offerClass',
    getWalletobjectsV1OfferClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/offerClass',
    postWalletobjectsV1OfferClassHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/offerClass/:resourceId',
    getWalletobjectsV1OfferClassResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/offerClass/:resourceId',
    putWalletobjectsV1OfferClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/offerClass/:resourceId',
    patchWalletobjectsV1OfferClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/offerClass/:resourceId/addMessage',
    postWalletobjectsV1OfferClassResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/offerObject',
    getWalletobjectsV1OfferObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/offerObject',
    postWalletobjectsV1OfferObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/offerObject/:resourceId',
    getWalletobjectsV1OfferObjectResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/offerObject/:resourceId',
    putWalletobjectsV1OfferObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/offerObject/:resourceId',
    patchWalletobjectsV1OfferObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/offerObject/:resourceId/addMessage',
    postWalletobjectsV1OfferObjectResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/permissions/:resourceId',
    getWalletobjectsV1PermissionsResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/permissions/:resourceId',
    putWalletobjectsV1PermissionsResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/privateContent/uploadPrivateData',
    postWalletobjectsV1PrivateContentUploadPrivateDataHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/privateContent/:issuerId/uploadPrivateImage',
    postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/walletobjects/v1/smartTap',
    postWalletobjectsV1SmartTapHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/transitClass',
    getWalletobjectsV1TransitClassHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/transitClass',
    postWalletobjectsV1TransitClassHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/transitClass/:resourceId',
    getWalletobjectsV1TransitClassResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/transitClass/:resourceId',
    putWalletobjectsV1TransitClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/transitClass/:resourceId',
    patchWalletobjectsV1TransitClassResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/transitClass/:resourceId/addMessage',
    postWalletobjectsV1TransitClassResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/walletobjects/v1/transitObject',
    getWalletobjectsV1TransitObjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/transitObject',
    postWalletobjectsV1TransitObjectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/walletobjects/v1/transitObject/:resourceId',
    getWalletobjectsV1TransitObjectResourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/walletobjects/v1/transitObject/:resourceId',
    putWalletobjectsV1TransitObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/walletobjects/v1/transitObject/:resourceId',
    patchWalletobjectsV1TransitObjectResourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/walletobjects/v1/transitObject/:resourceId/addMessage',
    postWalletobjectsV1TransitObjectResourceIdAddMessageHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
