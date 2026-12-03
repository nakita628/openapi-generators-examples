export const Generic400Example = {
  summary: 'Response code 400. Bad request.',
  value: {
    status: 400,
    errorCode: '702',
    message: 'Unexpected input: ", expected: }',
    errorType: 'validation',
  },
} as const

export const Generic401Example = {
  summary: 'Response code 401. Unauthorized.',
  value: {
    status: 401,
    errorCode: '000',
    message: 'HTTP Status Response - Unauthorized',
    errorType: 'security',
  },
} as const

export const Generic403Example = {
  summary: 'Response code 403. Forbidden.',
  value: {
    status: 403,
    errorCode: '901',
    message: 'Invalid Merchant Account',
    errorType: 'security',
    pspReference: '881611827877203B',
  },
} as const

export const Generic422Example = {
  summary: 'Response code 422. Unprocessable entity.',
  value: {
    status: 422,
    errorCode: '14_030',
    message: 'Return URL is missing.',
    errorType: 'validation',
    pspReference: '8816118280275544',
  },
} as const

export const Generic500Example = {
  summary: 'Response code 500. Internal server error.',
  value: {
    status: 500,
    errorCode: '905',
    message: 'Payment details are not supported',
    errorType: 'configuration',
    pspReference: '8516091485743033',
  },
} as const

export const GetPaymentLinksLinkIdBasic200Example = {
  summary: 'Payment link details',
  value: {
    amount: { currency: 'EUR', value: 8700 },
    countryCode: 'NL',
    expiresAt: '2021-04-08T14:06:39Z',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'shopper-reference-ekvL83',
    shopperLocale: 'hu-HU',
    shopperReference: 'shopper-reference-LZfdWZ',
    status: 'active',
    url: 'https://test.adyen.link/PL61C53A8B97E6915A',
    id: 'PL61C53A8B97E6915A',
  },
} as const

export const GetSessionsSessionIdSuccess200Example = {
  summary: 'Response code: 200 - Success',
  description: 'The status of the session with the specified ID.',
  value: { id: 'CS12345678', status: 'completed' },
} as const

export const GetStoredPaymentMethodsSuccess200Example = {
  summary: 'List of stored payment methods for specified shopper',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storedPaymentMethods: [
      {
        brand: 'visa',
        expiryMonth: '10',
        expiryYear: '30',
        holderName: 'John Smith',
        id: '7219687191761347',
        issuerName: 'ISSUER_NAME',
        lastFour: '1111',
        name: 'VISA',
        shopperEmail: 'john.smith@example.com',
        shopperReference: 'YOUR_SHOPPER_REFERENCE',
        supportedRecurringProcessingModels: ['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'],
        type: 'scheme',
      },
    ],
  },
} as const

export const PatchPaymentLinksLinkIdBasicExample = {
  summary: 'Update the status of a payment link',
  value: { status: 'expired' },
} as const

export const PatchPaymentLinksLinkIdBasic200Example = {
  summary: 'Payment link status updated',
  value: {
    amount: { currency: 'EUR', value: 8700 },
    countryCode: 'NL',
    expiresAt: '2021-04-08T14:06:39Z',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'shopper-reference-ekvL83',
    shopperLocale: 'hu-HU',
    shopperReference: 'shopper-reference-LZfdWZ',
    status: 'expired',
    url: 'https://test.adyen.link/PL61C53A8B97E6915A',
    id: 'PL61C53A8B97E6915A',
  },
} as const

export const PostApplePaySessionsBasicExample = {
  summary: 'Get payment session for Apple Pay',
  value: {
    displayName: 'YOUR_MERCHANT_NAME',
    domainName: 'YOUR_DOMAIN_NAME',
    merchantIdentifier: 'YOUR_MERCHANT_ID',
  },
} as const

export const PostApplePaySessionsBasic200Example = {
  summary: 'Payment session data for Apple Pay',
  value: { data: 'eyJ2Z...' },
} as const

export const PostCancelsCancelWithOwnReferenceExample = {
  summary: 'Cancel a payment using your own reference',
  description: 'Example cancel request with your own reference',
  value: {
    paymentReference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_PAYMENT',
    reference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_CANCELLATION',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostCancelsCancelWithOwnReference201Example = {
  summary: 'Payment cancellation requested',
  description: 'Example response when a payment cancellation was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentReference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_PAYMENT',
    reference: 'YOUR_UNIQUE_REFERENCE_FOR_THE_CANCELLATION',
    pspReference: '993617894906488A',
    status: 'received',
  },
} as const

export const PostCardDetailsBasicExample = {
  summary: 'Get a list of brands on a card with the unencrypted card number',
  description:
    'Example request for getting a list of brands on a card using the first 6 digits of the card number.',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', cardNumber: '411111' },
} as const

export const PostCardDetailsBasic200Example = {
  summary: 'List of brands on the card',
  description: 'Example response when the card is co-branded.',
  value: {
    brands: [
      { type: 'visa', supported: true },
      { type: 'cartebancaire', supported: true },
    ],
    fundingSource: 'CREDIT',
    isCardCommercial: false,
    issuingCountryCode: 'FR',
  },
} as const

export const PostCardDetailsSupportedBrandsExample = {
  summary: 'Get a list of brands on a card specifying your supported card brands',
  description:
    'Example request for getting a list of brands on a card using the first 6 digits of the card number and including the card brands you support.',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    cardNumber: '411111',
    supportedBrands: ['visa', 'mc', 'amex'],
  },
} as const

export const PostCardDetailsSupportedBrands200Example = {
  summary: 'List of brands on the card when you specify your supported card brands',
  description: 'Example response when the card is co-branded, and you only support Visa.',
  value: {
    brands: [
      { type: 'visa', supported: true },
      { type: 'cartebancaire', supported: false },
    ],
    fundingSource: 'CREDIT',
    isCardCommercial: false,
    issuingCountryCode: 'FR',
  },
} as const

export const PostDonationCampaignsDonationCampaignsExample = {
  summary: 'Get a list of active donation campaigns',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', currency: 'EUR' },
} as const

export const PostDonationCampaignsDonationCampaigns200Example = {
  summary: 'List of active donation campaigns',
  value: {
    donationCampaigns: [
      {
        id: 'DONATION_CAMPAIGN_ID',
        campaignName: 'DONATION_CAMPAIGN_NAME',
        donation: {
          currency: 'EUR',
          type: 'fixedAmounts',
          donationType: 'fixedAmounts',
          values: [100, 200, 300],
        },
        nonprofitName: 'NONPROFIT_NAME',
        causeName: 'NONPROFIT_CAUSE',
        nonprofitDescription: 'NONPROFIT_DESCRIPTION.',
        nonprofitUrl: 'NONPROFIT_WEBSITE_URL',
        logoUrl: 'NONPROFIT_LOGO_URL',
        bannerUrl: 'NONPROFIT_BANNER_URL',
        termsAndConditionsUrl: 'NONPROFIT_TERMS_AND_CONDITIONS_URL',
      },
      {
        id: 'DONATION_CAMPAIGN_ID',
        campaignName: 'DONATION_CAMPAIGN_NAME',
        donation: {
          currency: 'EUR',
          type: 'roundup',
          donationType: 'roundup',
          maxRoundupAmount: 100,
        },
        nonprofitName: 'NONPROFIT_NAME',
        causeName: 'NONPROFIT_CAUSE',
        nonprofitDescription: 'NONPROFIT_DESCRIPTION.',
        nonprofitUrl: 'NONPROFIT_WEBSITE_URL',
        logoUrl: 'NONPROFIT_LOGO_URL',
        bannerUrl: 'NONPROFIT_BANNER_URL',
        termsAndConditionsUrl: 'NONPROFIT_TERMS_AND_CONDITIONS_URL',
      },
    ],
  },
} as const

export const PostDonationsDonationsCampaignsExample = {
  summary: 'Make a donation to a campaign',
  value: {
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_DONATION_REFERENCE',
    paymentMethod: { type: 'scheme' },
    donationToken: 'YOUR_DONATION_TOKEN',
    donationOriginalPspReference: '991559660454807J',
    donationCampaignId: 'DONATION_CAMPAIGN_ID',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostDonationsDonationsCampaigns200Example = {
  summary: 'Successful donation to a campaign',
  value: {
    id: 'UNIQUE_RESOURCE_ID',
    status: 'completed',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_DONATION_REFERENCE',
    payment: {
      pspReference: '8535762347980628',
      resultCode: 'Authorised',
      amount: { currency: 'EUR', value: 1000 },
      merchantReference: 'YOUR_DONATION_REFERENCE',
    },
  },
} as const

export const PostForwardForwardCardExample = {
  summary: 'Forward stored payment details',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
    baseUrl: 'http://thirdparty.example.com',
    request: {
      httpMethod: 'post',
      urlSuffix: '/payments',
      credentials: 'YOUR_CREDENTIALS_FOR_THE_THIRD_PARTY',
      headers: { Authorization: 'Basic {{credentials}}' },
      body: '{"amount":{"value":100,"currency":"USD"},"paymentMethod":{"creditCard":{"holderName":"{{holderName}}","number":"{{number}}","expiryMonth":"{{expiryMonth}}","expiryYear":"{{expiryYear}}"}}}',
    },
  },
} as const

export const PostForwardForwardCard200Example = {
  summary: 'Outcome of the forward request',
  value: {
    storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
    pspReference: 'XB7XNCQ8HXSKGK82',
    response: {
      status: 200,
      headers: { 'thirdparty-version': '2023-10-16' },
      body: '{"success": "ok","data": {"tokenizeCreditCard": {"paymentMethod": {"id": "PAYMENT_METHOD_ID"}}}}',
    },
  },
} as const

export const PostOrdersBasicExample = {
  summary: 'Create an order',
  value: {
    reference: 'YOUR_ORDER_REFERENCE',
    amount: { value: 2500, currency: 'EUR' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostOrdersBasic200Example = {
  summary: 'Order created',
  value: {
    pspReference: '8616178914061985',
    resultCode: 'Success',
    expiresAt: '2021-04-09T14:16:46Z',
    orderData:
      'Ab02b4c0!BQABAgCxXvknCldOcRElkxY8Za7iyym4Wv8aDzyNwmj/3nh4G6YtwnUIJHaK62NlN4oIsACdkn1FEjBwKlheG40jvXcYGBk4KFV5WvOhTVCpv/KXnkrI7xQv/u2lE7U4wA+HPB6K4Zj2L8xO/ogZi+zGZqFs5m16jmkH7ku6FzXygXLNuUCuOlmlXSZhdkHHTNVQSq1MELDK9OL74y532ETRPTCNxx8WlEiZB+LDqYrPvH9GgigtD5kw8Do45jfFfG72kWBEgfYqp4mbUmBB9ebXFYZKfF0qvW1x7A2Y9+/MFlTIdXfKW484bJeDBCTTrmKGXIj+U4r5imr5fXTyNLcrxyUqwrb9jg+5B4qg1XB6Cgj5UPlSI4O62I7v0s5TTj69dzLwUQRxSQbwLrZVGYavXzeVKI54BVLRV3d/+BbPvTqnTo34UhfZbPlOx9F2eyaS0ZXdOKnHw89uGUgxUpLsMqnbRysi/pxpZaulel+0mExb68wVxb/7Teob5eRG4gp7cfZVZs6tLXOYWL+W0TqIlsa3hWsfM0LeaovzkoDtW/pK5JABXwMtLig9tsxoEh9ONYtIzkXC21LZ8ebiuSIMaPizjF8yca+QxrCZalQsu6uKnBz/mm8nnsflaGU2QS5zcoxk1RudL1Bl36LM9UZGPpFEYWiYA4sUsnNLw7peJjWCGhDepnwMv4TlgsEtoDtz1T54AEp7ImtleSI6IkFGMEFBQTEwM0NBNTM3RUFFRDg3QzI0REQ1MzkwOUI4MEE3OEE5MjNFMzgyM0Q2OERBQ0M5NEI5RkY4MzA1REMifRslOdmfgUHTXl66WPD9xoW2whIeRx/jR++2MqNE16x6zQy+KtDN8/h60crZwmqkjVTQYqQlsYSYDHSIyb4wnnay16/5il1yS7vN3UCLaTXjYBIAyyx6Wr9j4P3CI/etB+PpviHoESC4mV6ZN4whMDQyziQ8s230GtboXbh42qND7rk9phySBogowQlXrtF+l2n2F46nyif0owEgik5fGARfvjZtY2w23s30KMLNwU4gWSvX4H6RMVS8TfZH2fKfNrwB3tZUXwYkELs5ntaHysswq5Mn5aq2BKAMHu/Rh/wureMSI73Qi0avjrzWCwzt3JH4wnzErMnOZwSdgA==',
    reference: 'shopper-reference-ekvL83',
    remainingAmount: { currency: 'EUR', value: 2500 },
    amount: { currency: 'EUR', value: 300 },
  },
} as const

export const PostOrdersCancelBasicExample = {
  summary: 'Cancel an order',
  value: {
    order: { pspReference: '8815517812932012', orderData: '823fh892f8f18f4...148f13f9f3f' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostOrdersCancelBasic200Example = {
  summary: 'Order cancelled',
  value: { pspReference: '8816178914079738', resultCode: 'Received' },
} as const

export const PostOriginKeysBasicExample = {
  summary: 'Get origin keys',
  value: {
    originDomains: [
      'https://www.your-domain1.com',
      'https://www.your-domain2.com',
      'https://www.your-domain3.com',
    ],
  },
} as const

export const PostOriginKeysBasic200Example = {
  summary: "Example response for request 'basic'",
  value: {
    originKeys: {
      'https://www.your-domain1.com':
        'pub.v2.8116178901076090.aHR0cHM6Ly93d3cueW91ci1kb21haW4xLmNvbQ.pvbYlrXz0ICP4kwMJXDGDLVMqALhwXr1MSRjT-fkhvw',
      'https://www.your-domain3.com':
        'pub.v2.8116178901076090.aHR0cHM6Ly93d3cueW91ci1kb21haW4zLmNvbQ.FrTpVz7_RzAywKasM0kXCRoMfoMkKIKaxjFymRGORIc',
      'https://www.your-domain2.com':
        'pub.v2.8116178901076090.aHR0cHM6Ly93d3cueW91ci1kb21haW4yLmNvbQ.LdN9kvJ35fYFFiBSJA4idMnwwxJ5_yXpeNS__Ap5wkg',
    },
  },
} as const

export const PostPaymentLinksBasicExample = {
  summary: 'Create a payment link',
  value: {
    reference: 'YOUR_ORDER_NUMBER',
    amount: { value: 1250, currency: 'BRL' },
    countryCode: 'BR',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    shopperEmail: 'test@email.com',
    shopperLocale: 'pt-BR',
    billingAddress: {
      street: 'Roque Petroni Jr',
      postalCode: '59000060',
      city: 'São Paulo',
      houseNumberOrName: '999',
      country: 'BR',
      stateOrProvince: 'SP',
    },
    deliveryAddress: {
      street: 'Roque Petroni Jr',
      postalCode: '59000060',
      city: 'São Paulo',
      houseNumberOrName: '999',
      country: 'BR',
      stateOrProvince: 'SP',
    },
  },
} as const

export const PostPaymentLinksBasic201Example = {
  summary: 'Payment link created',
  value: {
    amount: { currency: 'BRL', value: 1250 },
    billingAddress: {
      city: 'São Paulo',
      country: 'BR',
      houseNumberOrName: '999',
      postalCode: '59000060',
      stateOrProvince: 'SP',
      street: 'Roque Petroni Jr',
    },
    countryCode: 'BR',
    deliveryAddress: {
      city: 'São Paulo',
      country: 'BR',
      houseNumberOrName: '999',
      postalCode: '59000060',
      stateOrProvince: 'SP',
      street: 'Roque Petroni Jr',
    },
    expiresAt: '2022-10-28T09:16:22Z',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_NUMBER',
    reusable: false,
    shopperEmail: 'test@email.com',
    shopperLocale: 'pt-BR',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    id: 'PLE83C39B0A0DE0C1E',
    status: 'active',
    url: 'https://test.adyen.link/PLE83C39B0A0DE0C1E',
  },
} as const

export const PostPaymentMethodsBalanceBasicExample = {
  summary: 'Get gift card balance specifying amount of 10 EUR',
  value: {
    paymentMethod: { type: 'givex', number: '4126491073027401', cvc: '737' },
    amount: { currency: 'EUR', value: 1000 },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentMethodsBalanceBasic200Example = {
  summary: 'Gift card balance greater than amount specified in request',
  value: {
    pspReference: 'KHQC5N7G84BLNK43',
    resultCode: 'Success',
    balance: { currency: 'EUR', value: 5000 },
  },
} as const

export const PostPaymentMethodsBalanceNotEnoughExample = {
  summary: 'Get gift card balance specifying amount of 100 EUR',
  value: {
    paymentMethod: { type: 'givex', number: '4126491073027401', cvc: '737' },
    amount: { currency: 'EUR', value: 10000 },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentMethodsBalanceNotEnough200Example = {
  summary: 'Gift card balance lower than amount specified in request',
  value: {
    pspReference: 'FKSPNCQ8HXSKGK82',
    resultCode: 'NotEnoughBalance',
    balance: { currency: 'EUR', value: 5000 },
  },
} as const

export const PostPaymentMethodsBasicExample = {
  summary: 'Get available payment methods',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
} as const

export const PostPaymentMethodsBasic200Example = {
  summary: 'List of available payment methods',
  value: {
    paymentMethods: [
      { name: 'ACH Direct Debit', type: 'ach' },
      { name: 'Adyen Voucher', type: 'adyen_test_voucher' },
      { name: 'AfterPay Invoice', type: 'afterpay_default' },
      { name: 'AfterPay DirectDebit', type: 'afterpay_directdebit' },
      { name: 'Afterpay', type: 'afterpaytouch' },
      { name: 'Cards', type: 'scheme' },
      { name: 'AliPay', type: 'alipay' },
      { name: 'AliPay HK', type: 'alipay_hk' },
      { name: 'AliPay', type: 'alipay_wap' },
      { name: 'Android Pay', type: 'androidpay' },
      { name: 'Apple Pay', type: 'applepay' },
      { name: 'Credit Card via AsiaPay', type: 'asiapay' },
      { name: 'China UnionPay', type: 'asiapay_unionpay' },
      { name: 'Baby Gift Card', type: 'babygiftcard' },
      { name: 'Baloto', type: 'baloto' },
      { name: 'BancNet', type: 'bancnet' },
      { name: 'Bank Transfer (BG)', type: 'bankTransfer_BG' },
      { name: 'Bank Transfer (CH)', type: 'bankTransfer_CH' },
      { name: 'Bank Transfer (DE)', type: 'bankTransfer_DE' },
      { name: 'Bank Transfer (FI)', type: 'bankTransfer_FI' },
      { name: 'Bank Transfer (GB)', type: 'bankTransfer_GB' },
      { name: 'Bank Transfer (HU)', type: 'bankTransfer_HU' },
      { name: 'SEPA Bank Transfer', type: 'bankTransfer_IBAN' },
      { name: 'Bank Transfer (IE)', type: 'bankTransfer_IE' },
      { name: 'Electronic Bank Transfer (MX)', type: 'bankTransfer_MX_linked' },
      { name: 'Bank Transfer (MX)', type: 'bankTransfer_MX_offline' },
      { name: 'Bank Transfer (NL)', type: 'bankTransfer_NL' },
      { name: 'Bank Transfer (PL)', type: 'bankTransfer_PL' },
      { name: 'Bank Transfer (SE)', type: 'bankTransfer_SE' },
      { name: 'Bank Transfer (US)', type: 'bankTransfer_US' },
      { name: 'Payconiq by Bancontact', type: 'bcmc_mobile' },
      { name: 'Bijenkorf Cadeaucard', type: 'bijcadeaucard' },
      { name: '99Bill', type: 'bill99' },
      { name: 'Online Banking India', type: 'billdesk_online' },
      { name: 'UPI', type: 'billdesk_upi' },
      { name: 'Wallets India', type: 'billdesk_wallet' },
      { name: 'Blik', type: 'blik' },
      { name: 'Bloemen Giftcard', type: 'bloemengiftcard' },
      { name: 'Boekenbon Giftcard', type: 'boekenbon' },
      { name: 'Boleto', type: 'boleto' },
      { name: 'Boleto Bancario', type: 'boletobancario_santander' },
      { name: 'Bradesco', type: 'bradesco' },
      { name: 'Cash-Ticket', type: 'cashticket' },
      { name: 'CashU', type: 'cashu' },
      { name: 'CCAvenue', type: 'ccavenue' },
      { name: 'Mula Checkout', type: 'cellulant' },
      { name: 'Chasin Giftcard', type: 'chasingiftcard' },
      { name: 'Clearpay', type: 'clearpay' },
      { name: 'ClickandBuy', type: 'clickandbuy' },
      { name: 'Paiement en 3 fois par Cartes Bancaires', type: 'cofinoga_3xcb' },
      { name: 'Costes Giftcard', type: 'costesgiftcard' },
      { name: 'custom_settlement', type: 'custom_settlement' },
      { name: 'DANA', type: 'dana' },
      { name: 'DineroMail', type: 'dineromail' },
      { name: 'Online bank transfer.', type: 'directEbanking' },
      { name: 'Direct Debit Brazil - Banco do Brazil', type: 'directdebit_BR_bancodobrasil' },
      { name: 'Direct Debit Brazil - Bradesco', type: 'directdebit_BR_bradesco' },
      { name: 'Direct Debit Brazil - Caixa Economica Federal', type: 'directdebit_BR_caixa' },
      { name: 'Direct Debit Brazil - HSBC', type: 'directdebit_BR_hsbc' },
      { name: 'Direct Debit Brazil - Itau', type: 'directdebit_BR_itau' },
      { name: 'Direct Debit Brazil - Santander', type: 'directdebit_BR_santander' },
      { name: 'BACS Direct Debit', type: 'directdebit_GB' },
      { name: 'Alfamart', type: 'doku_alfamart' },
      { name: 'BCA Bank Transfer', type: 'doku_bca_va' },
      { name: 'BNI VA', type: 'doku_bni_va' },
      { name: 'BRI VA', type: 'doku_bri_va' },
      { name: 'CIMB VA', type: 'doku_cimb_va' },
      { name: 'Danamon VA', type: 'doku_danamon_va' },
      { name: 'Indomaret', type: 'doku_indomaret' },
      { name: 'Mandiri VA', type: 'doku_mandiri_va' },
      { name: 'OVO', type: 'doku_ovo' },
      { name: 'Bank Transfer', type: 'doku_permata_lite_atm' },
      { name: 'DOKU wallet', type: 'doku_wallet' },
      { name: 'Dragonpay Prepaid Credits', type: 'dragonpay_credits' },
      { name: 'Online Banking', type: 'dragonpay_ebanking' },
      { name: 'GCash', type: 'dragonpay_gcash' },
      { name: 'Over The Counter Banks', type: 'dragonpay_otc_banking' },
      { name: 'OTC non-Bank via Dragonpay', type: 'dragonpay_otc_non_banking' },
      { name: 'Convenience Stores', type: 'dragonpay_otc_philippines' },
      { name: '7/11', type: 'dragonpay_seveneleven' },
      { name: 'eagleeye_voucher', type: 'eagleeye_voucher' },
      { name: 'Finnish E-Banking', type: 'ebanking_FI' },
      { name: 'Pay-easy ATM', type: 'econtext_atm' },
      { name: 'Online Banking', type: 'econtext_online' },
      { name: '7-Eleven', type: 'econtext_seven_eleven' },
      { name: 'Convenience Stores', type: 'econtext_stores' },
      { name: 'eft_directdebit_CA', type: 'eft_directdebit_CA' },
      { name: 'Lastschrift (ELV)', type: 'elv' },
      { name: 'Bank Payment', type: 'entercash' },
      { name: 'Nationale Entertainment Card', type: 'entertainmentcard' },
      { name: 'EPS', type: 'eps' },
      { name: 'Expert Cadeaukaart', type: 'expertgiftcard' },
      { name: '3x Oney', type: 'facilypay_3x' },
      { name: '4x Oney', type: 'facilypay_4x' },
      { name: 'Fashioncheque', type: 'fashioncheque' },
      { name: 'Fawry', type: 'fawry' },
      { name: 'FijnCadeau', type: 'fijncadeau' },
      { name: 'Fleurop Bloemenbon', type: 'fleuropbloemenbon' },
      { name: 'Fonq Giftcard', type: 'fonqgiftcard' },
      { name: 'Gall & Gall', type: 'gallgall' },
      { name: 'GCash', type: 'gcash' },
      { name: 'Generic GiftCard', type: 'genericgiftcard' },
      { name: 'GiftFor2', type: 'giftfor2card' },
      { name: 'Givex', type: 'givex' },
      { name: 'Globe GCash', type: 'globegcash' },
      { name: 'Goldsmiths Card', type: 'goldsmithscard' },
      { name: 'GoPay Wallet', type: 'gopay_wallet' },
      { name: 'OVO', type: 'grabpay_ID' },
      { name: 'GrabPay', type: 'grabpay_PH' },
      { name: 'GrabPay', type: 'grabpay_SG' },
      { name: 'Hallmark Card', type: 'hallmarkcard' },
      { name: 'HDFC', type: 'hdfc' },
      { name: 'Hunkemoller Member Card', type: 'hmclub' },
      { name: 'Hunkemoller Lingerie Card', type: 'hmlingerie' },
      { name: 'iDEAL', type: 'ideal' },
      { name: 'igive', type: 'igive' },
      { name: 'Korean Account Transfer (IniPay)', type: 'inicisIniPay_accounttransfer' },
      { name: 'Korean Credit Cards (IniPay)', type: 'inicisIniPay_creditcard' },
      { name: 'Korean Mobile Phone (IniPay)', type: 'inicisIniPay_mobilephone' },
      { name: 'Korean Virtual Account (IniPay)', type: 'inicisIniPay_virtualaccount' },
      { name: 'Korean Account Transfer (Mobile)', type: 'inicisMobile_accounttransfer' },
      { name: 'Korean Credit Cards (Mobile)', type: 'inicisMobile_creditcard' },
      { name: 'Korean Mobile Phone (Mobile)', type: 'inicisMobile_mobilephone' },
      { name: 'Korean Virtual Account (Mobile)', type: 'inicisMobile_virtualaccount' },
      { name: 'Korean Credit Cards', type: 'inicis_creditcard' },
      { name: 'Interac® Online', type: 'interac' },
      { name: 'Instant EFT', type: 'ipay' },
      { name: 'iPay88', type: 'ipay88' },
      { name: 'isracard', type: 'isracard' },
      { name: 'Phone Payment', type: 'ivr' },
      { name: 'Landline phone', type: 'ivrLandline' },
      { name: 'Mobile phone', type: 'ivrMobile' },
      { name: 'Kado Wereld', type: 'kadowereld' },
      { name: 'KakaoPay', type: 'kakaopay' },
      { name: 'Karen Millen Card', type: 'karenmillen' },
      { name: 'Karen Millen GiftCard', type: 'karenmillengiftcard' },
      { name: 'Bank Transfer', type: 'kcp_banktransfer' },
      { name: 'Korea–issued cards', type: 'kcp_creditcard' },
      { name: 'PayCo', type: 'kcp_payco' },
      { name: 'Naver Pay', type: 'kcp_naverpay' },
      { name: 'Virtual Account via KCP', type: 'kcp_va' },
      { name: 'Pay later with Klarna.', type: 'klarna' },
      { name: 'Pay over time with Klarna.', type: 'klarna_account' },
      { name: 'Buy Now, Pay Later with Billie', type: 'klarna_b2b' },
      { name: 'Pay now with Klarna.', type: 'klarna_paynow' },
      { name: 'Leisure Card', type: 'leisurecard' },
      { name: 'China Credit Card', type: 'lianlianpay_creditcard' },
      { name: 'China Debit Card', type: 'lianlianpay_debitcard' },
      { name: 'China Online Banking - Credit Card', type: 'lianlianpay_ebanking_credit' },
      { name: 'China Online Banking - Debit Card', type: 'lianlianpay_ebanking_debit' },
      { name: 'China Online Banking - Enterprise', type: 'lianlianpay_ebanking_enterprise' },
      { name: 'Loods5 Cadeaukaart', type: 'loods5giftcard' },
      { name: 'Loods5 Tegoedbon', type: 'loods5prepaidcard' },
      { name: 'Love2Shop GiftCard', type: 'love2shop' },
      { name: 'mada', type: 'mada' },
      { name: 'Mappin & Webb Card', type: 'mappinwebbcard' },
      { name: 'MB WAY', type: 'mbway' },
      { name: 'Amazon Pay', type: 'amazonpay' },
      { name: 'Mercado Pago', type: 'mercadopago' },
      { name: 'MobilePay', type: 'mobilepay' },
      { name: 'AliPay via Razer Merchant Services', type: 'molpay_alipay' },
      { name: '7-Eleven', type: 'molpay_cash' },
      { name: 'CIMB Virtual Account', type: 'molpay_cimb_va' },
      { name: 'Malaysia E-Banking via Razer Merchant Services', type: 'molpay_ebanking_MY' },
      { name: 'Vietnam E-Banking', type: 'molpay_ebanking_VN' },
      { name: 'Malaysia E-Banking', type: 'molpay_ebanking_fpx_MY' },
      { name: 'eNETS Debit', type: 'molpay_enetsd' },
      { name: 'epay', type: 'molpay_epay' },
      { name: 'Esapay', type: 'molpay_esapay' },
      { name: 'MyClear FPX', type: 'molpay_fpx' },
      { name: 'Maybank2u', type: 'molpay_maybank2u' },
      { name: 'Nganluong', type: 'molpay_nganluong' },
      { name: 'Convenience Stores Thailand', type: 'molpay_paysbuy' },
      { name: 'MOLPoints', type: 'molpay_points' },
      { name: 'RHB Now', type: 'molpay_rhb' },
      { name: 'SAM by SingPost', type: 'molpay_singpost' },
      { name: 'MOLWallet', type: 'molpay_wallet' },
      { name: 'MoMo ATM', type: 'momo_atm' },
      { name: 'Momo Wallet', type: 'momo_wallet' },
      { name: 'Moneybookers', type: 'moneybookers' },
      { name: 'Multibanco', type: 'multibanco' },
      { name: 'De Nationale Musicalcard', type: 'musicalcard' },
      { name: 'Nationale Bioscoopbon', type: 'nationalebioscoopbon' },
      { name: 'Nationale Tuinbon', type: 'nationaletuinbon' },
      { name: 'Nationale Verwen Cadeaubon', type: 'nationaleverwencadeaubon' },
      { name: 'BankAxess', type: 'netaxept_bankaxess' },
      { name: 'NETELLER', type: 'neteller' },
      { name: 'Onebip', type: 'onebip' },
      { name: 'One Two Three', type: 'onetwothree' },
      { name: 'Online Banking PL', type: 'onlineBanking_PL' },
      { name: 'Online banking', type: 'openbanking_UK' },
      { name: 'Oxxo', type: 'oxxo' },
      { name: 'Pathe Giftcard', type: 'pathegiftcard' },
      { name: 'PayBright', type: 'paybright' },
      { name: 'Maya Wallet', type: 'paymaya_wallet' },
      { name: 'PayPal', type: 'paypal' },
      { name: 'Paysafecard', type: 'paysafecard' },
      { name: 'Payshop', type: 'payshop' },
      { name: 'PayD AMT via Paythru', type: 'paythru_amt' },
      { name: 'EFT via Paythru', type: 'paythru_eft' },
      { name: 'PayTM', type: 'paytm' },
      { name: 'PayU UPI', type: 'payu_IN_upi' },
      { name: 'EFT Pro via PayU', type: 'payu_ZA_eftpro' },
      { name: 'Google Pay', type: 'paywithgoogle' },
      { name: 'pix', type: 'pix' },
      { name: 'Plastix', type: 'plastix' },
      { name: 'Pluim', type: 'pluimgiftcard' },
      { name: 'Podium Card', type: 'podiumcard' },
      { name: 'POLi', type: 'poli' },
      { name: 'PPS', type: 'pps' },
      { name: 'Primera Cadeaukaart', type: 'primeracadeaucard' },
      { name: 'Illicado Gift Card', type: 'prosodie_illicado' },
      { name: 'PSE', type: 'pse' },
      { name: 'Qiwi Wallet', type: 'qiwiwallet' },
      { name: 'RatePay Invoice', type: 'ratepay' },
      { name: 'RatePay Direct Debit', type: 'ratepay_directdebit' },
      { name: 'Rituals Giftcard', type: 'rituals' },
      { name: 'Rob Peetoom Giftcard', type: 'robpeetoomgiftcard' },
      { name: 'SafetyPay', type: 'safetypay' },
      { name: 'SafetyPay Cash', type: 'safetypay_cash' },
      { name: 'Shoes&Accessories Cadeau', type: 'sagiftcard' },
      { name: 'Score Giftcard', type: 'scoregiftcard' },
      { name: 'SEB Direktbetalning', type: 'sebdirectpayment' },
      { name: 'SEPA Direct Debit', type: 'sepadirectdebit' },
      { name: '7-Eleven', type: 'seveneleven' },
      { name: 'Premium SMS', type: 'sms' },
      { name: 'SVS', type: 'svs' },
      { name: 'Swish', type: 'swish' },
      { name: 'TCS Test GiftCard', type: 'tcstestgiftcard' },
      { name: 'TenPay', type: 'tenpay' },
      { name: 'The Sting Giftcard', type: 'thestinggiftcard' },
      { name: 'TrueMoney', type: 'truemoney' },
      { name: 'Trustly', type: 'trustly' },
      { name: 'Online Banking by Trustpay', type: 'trustpay' },
      { name: 'TWINT', type: 'twint' },
      { name: 'Ukash', type: 'ukash' },
      { name: 'UnionPay', type: 'unionpay' },
      { name: 'UPI Collect', type: 'upi_collect' },
      { name: 'Valuelink', type: 'valuelink' },
      { name: 'V&D Cadeaukaart', type: 'vdcadeaucard' },
      { name: 'Vipps', type: 'vipps' },
      { name: 'Visa Checkout', type: 'visacheckout' },
      { name: 'VVV Cadeaubon', type: 'vvvcadeaubon' },
      { name: 'VVV Giftcard', type: 'vvvgiftcard' },
      { name: 'Webshop Giftcard', type: 'webshopgiftcard' },
      { name: 'WeChat Pay', type: 'wechatpayMiniProgram' },
      { name: 'WeChat Pay', type: 'wechatpayQR' },
      { name: 'WeChat Pay', type: 'wechatpayWeb' },
      { name: 'WE Fashion Giftcard', type: 'wefashiongiftcard' },
      { name: 'Western Union', type: 'westernunion' },
      { name: 'Winkel Cheque', type: 'winkelcheque' },
      { name: 'WOS Card', type: 'woscard' },
      { name: 'Alfa-Click', type: 'yandex_alfaclick' },
      { name: 'Pay using bank card', type: 'yandex_bank_card' },
      { name: 'Cash terminals', type: 'yandex_cash' },
      { name: 'Pay using installments', type: 'yandex_installments' },
      { name: 'YooMoney', type: 'yandex_money' },
      { name: 'Promsvyazbank', type: 'yandex_promsvyazbank' },
      { name: 'SberPay', type: 'yandex_sberbank' },
      { name: 'WebMoney', type: 'yandex_webmoney' },
      { name: 'Your Gift', type: 'yourgift' },
      { name: 'Zip', type: 'zip' },
    ],
  },
} as const

export const PostPaymentMethodsFilteredExample = {
  summary: 'Get payment methods based on the country and amount',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    countryCode: 'NL',
    shopperLocale: 'nl-NL',
    amount: { currency: 'EUR', value: 1000 },
  },
} as const

export const PostPaymentMethodsFiltered200Example = {
  summary: 'List of available payment methods, based on the specified country and amount',
  value: {
    paymentMethods: [
      { name: 'iDEAL', type: 'ideal' },
      { name: 'Hitelkártya', type: 'scheme' },
      { name: 'PayPal', type: 'paypal' },
      { name: 'AfterPay Invoice', type: 'afterpay_default' },
      { name: 'Pay later with Klarna.', type: 'klarna' },
      { name: 'SEPA Direct Debit', type: 'sepadirectdebit' },
      { name: 'Paysafecard', type: 'paysafecard' },
      { name: 'Bijenkorf Cadeaucard', type: 'bijcadeaucard' },
      { name: 'Fonq Giftcard', type: 'fonqgiftcard' },
      { name: 'Bank Transfer (NL)', type: 'bankTransfer_NL' },
      { name: 'Pathe Giftcard', type: 'pathegiftcard' },
      { name: 'VVV Giftcard', type: 'vvvgiftcard' },
      { name: 'Podium Card', type: 'podiumcard' },
      { name: 'RatePay Direct Debit', type: 'ratepay_directdebit' },
      { name: 'Rituals Giftcard', type: 'rituals' },
      { name: 'Hunkemoller Lingerie Card', type: 'hmlingerie' },
      { name: 'Primera Cadeaukaart', type: 'primeracadeaucard' },
      { name: 'Fashioncheque', type: 'fashioncheque' },
      { name: 'NETELLER', type: 'neteller' },
      { name: 'Adyen Voucher', type: 'adyen_test_voucher' },
      { name: 'AfterPay B2B', type: 'afterpay_b2b' },
      { name: 'AfterPay DirectDebit', type: 'afterpay_directdebit' },
      { name: 'AliPay', type: 'alipay' },
      { name: 'AliPay', type: 'alipay_wap' },
      { name: 'Android Pay', type: 'androidpay' },
      { name: 'Apple Pay', type: 'applepay' },
      { name: 'Baby Gift Card', type: 'babygiftcard' },
      { name: 'SEPA Bank Transfer', type: 'bankTransfer_IBAN' },
      { name: 'Bloemen Giftcard', type: 'bloemengiftcard' },
      { name: 'Boekenbon Giftcard', type: 'boekenbon' },
      { name: 'Cash-Ticket', type: 'cashticket' },
      { name: 'Chasin Giftcard', type: 'chasingiftcard' },
      { name: 'ClickandBuy', type: 'clickandbuy' },
      { name: 'Costes Giftcard', type: 'costesgiftcard' },
      { name: 'custom_settlement', type: 'custom_settlement' },
      { name: 'eft_directdebit_CA', type: 'eft_directdebit_CA' },
      { name: 'Nationale Entertainment Card', type: 'entertainmentcard' },
      { name: 'Expert Cadeaukaart', type: 'expertgiftcard' },
      { name: 'FijnCadeau', type: 'fijncadeau' },
      { name: 'Fleurop Bloemenbon', type: 'fleuropbloemenbon' },
      { name: 'Gall & Gall', type: 'gallgall' },
      { name: 'Generic GiftCard', type: 'genericgiftcard' },
      { name: 'GiftFor2', type: 'giftfor2card' },
      { name: 'Givex', type: 'givex' },
      { name: 'Goldsmiths Card', type: 'goldsmithscard' },
      { name: 'Hunkemoller Member Card', type: 'hmclub' },
      { name: 'Phone Payment', type: 'ivr' },
      { name: 'Landline phone', type: 'ivrLandline' },
      { name: 'Mobile phone', type: 'ivrMobile' },
      { name: 'Kado Wereld', type: 'kadowereld' },
      { name: 'Karen Millen GiftCard', type: 'karenmillengiftcard' },
      { name: 'Leisure Card', type: 'leisurecard' },
      { name: 'Loods5 Cadeaukaart', type: 'loods5giftcard' },
      { name: 'Loods5 Tegoedbon', type: 'loods5prepaidcard' },
      { name: 'Amazon Pay', type: 'amazonpay' },
      { name: 'MOLPoints', type: 'molpay_points' },
      { name: 'Moneybookers', type: 'moneybookers' },
      { name: 'De Nationale Musicalcard', type: 'musicalcard' },
      { name: 'Nationale Bioscoopbon', type: 'nationalebioscoopbon' },
      { name: 'Nationale Tuinbon', type: 'nationaletuinbon' },
      { name: 'Nationale Verwen Cadeaubon', type: 'nationaleverwencadeaubon' },
      { name: 'Onebip', type: 'onebip' },
      { name: 'Google Pay', type: 'paywithgoogle' },
      { name: 'Plastix', type: 'plastix' },
      { name: 'Pluim', type: 'pluimgiftcard' },
      { name: 'Illicado Gift Card', type: 'prosodie_illicado' },
      { name: 'RatePay Invoice', type: 'ratepay' },
      { name: 'Rob Peetoom Giftcard', type: 'robpeetoomgiftcard' },
      { name: 'Shoes&Accessories Cadeau', type: 'sagiftcard' },
      { name: 'Score Giftcard', type: 'scoregiftcard' },
      { name: 'Premium SMS', type: 'sms' },
      { name: 'SVS', type: 'svs' },
      { name: 'TCS Test GiftCard', type: 'tcstestgiftcard' },
      { name: 'The Sting Giftcard', type: 'thestinggiftcard' },
      { name: 'Ukash', type: 'ukash' },
      { name: 'UnionPay', type: 'unionpay' },
      { name: 'Valuelink', type: 'valuelink' },
      { name: 'V&D Cadeaukaart', type: 'vdcadeaucard' },
      { name: 'Visa Checkout', type: 'visacheckout' },
      { name: 'VVV Cadeaubon', type: 'vvvcadeaubon' },
      { name: 'Webshop Giftcard', type: 'webshopgiftcard' },
      { name: 'WE Fashion Giftcard', type: 'wefashiongiftcard' },
      { name: 'Western Union', type: 'westernunion' },
      { name: 'Winkel Cheque', type: 'winkelcheque' },
      { name: 'Your Gift', type: 'yourgift' },
    ],
  },
} as const

export const PostPaymentMethodsIncludeStoredExample = {
  summary: 'Get payment methods including stored card details',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    countryCode: 'NL',
    amount: { currency: 'EUR', value: 1000 },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
  },
} as const

export const PostPaymentMethodsIncludeStored200Example = {
  summary: 'Example response that includes stored payment methods',
  value: {
    paymentMethods: [
      { name: 'iDEAL', type: 'ideal' },
      { name: 'Cards', type: 'scheme' },
      { name: 'PayPal', type: 'paypal' },
      { name: 'AfterPay Invoice', type: 'afterpay_default' },
      { name: 'Pay later with Klarna.', type: 'klarna' },
      { name: 'SEPA Direct Debit', type: 'sepadirectdebit' },
      { name: 'Paysafecard', type: 'paysafecard' },
      { name: 'Bijenkorf Cadeaucard', type: 'bijcadeaucard' },
      { name: 'Fonq Giftcard', type: 'fonqgiftcard' },
      { name: 'Bank Transfer (NL)', type: 'bankTransfer_NL' },
      { name: 'Pathe Giftcard', type: 'pathegiftcard' },
      { name: 'VVV Giftcard', type: 'vvvgiftcard' },
      { name: 'Podium Card', type: 'podiumcard' },
      { name: 'RatePay Direct Debit', type: 'ratepay_directdebit' },
      { name: 'Rituals Giftcard', type: 'rituals' },
      { name: 'Hunkemoller Lingerie Card', type: 'hmlingerie' },
      { name: 'Primera Cadeaukaart', type: 'primeracadeaucard' },
      { name: 'Fashioncheque', type: 'fashioncheque' },
      { name: 'NETELLER', type: 'neteller' },
      { name: 'Adyen Voucher', type: 'adyen_test_voucher' },
      { name: 'AfterPay B2B', type: 'afterpay_b2b' },
      { name: 'AfterPay DirectDebit', type: 'afterpay_directdebit' },
      { name: 'AliPay', type: 'alipay' },
      { name: 'AliPay', type: 'alipay_wap' },
      { name: 'Android Pay', type: 'androidpay' },
      { name: 'Apple Pay', type: 'applepay' },
      { name: 'Baby Gift Card', type: 'babygiftcard' },
      { name: 'SEPA Bank Transfer', type: 'bankTransfer_IBAN' },
      { name: 'Bloemen Giftcard', type: 'bloemengiftcard' },
      { name: 'Boekenbon Giftcard', type: 'boekenbon' },
      { name: 'Cash-Ticket', type: 'cashticket' },
      { name: 'Chasin Giftcard', type: 'chasingiftcard' },
      { name: 'ClickandBuy', type: 'clickandbuy' },
      { name: 'Costes Giftcard', type: 'costesgiftcard' },
      { name: 'custom_settlement', type: 'custom_settlement' },
      { name: 'eft_directdebit_CA', type: 'eft_directdebit_CA' },
      { name: 'Nationale Entertainment Card', type: 'entertainmentcard' },
      { name: 'Expert Cadeaukaart', type: 'expertgiftcard' },
      { name: 'FijnCadeau', type: 'fijncadeau' },
      { name: 'Fleurop Bloemenbon', type: 'fleuropbloemenbon' },
      { name: 'Gall & Gall', type: 'gallgall' },
      { name: 'Generic GiftCard', type: 'genericgiftcard' },
      { name: 'GiftFor2', type: 'giftfor2card' },
      { name: 'Givex', type: 'givex' },
      { name: 'Goldsmiths Card', type: 'goldsmithscard' },
      { name: 'Hunkemoller Member Card', type: 'hmclub' },
      { name: 'Phone Payment', type: 'ivr' },
      { name: 'Landline phone', type: 'ivrLandline' },
      { name: 'Mobile phone', type: 'ivrMobile' },
      { name: 'Kado Wereld', type: 'kadowereld' },
      { name: 'Karen Millen GiftCard', type: 'karenmillengiftcard' },
      { name: 'Leisure Card', type: 'leisurecard' },
      { name: 'Loods5 Cadeaukaart', type: 'loods5giftcard' },
      { name: 'Loods5 Tegoedbon', type: 'loods5prepaidcard' },
      { name: 'Amazon Pay', type: 'amazonpay' },
      { name: 'MOLPoints', type: 'molpay_points' },
      { name: 'Moneybookers', type: 'moneybookers' },
      { name: 'De Nationale Musicalcard', type: 'musicalcard' },
      { name: 'Nationale Bioscoopbon', type: 'nationalebioscoopbon' },
      { name: 'Nationale Tuinbon', type: 'nationaletuinbon' },
      { name: 'Nationale Verwen Cadeaubon', type: 'nationaleverwencadeaubon' },
      { name: 'Onebip', type: 'onebip' },
      { name: 'Google Pay', type: 'paywithgoogle' },
      { name: 'Plastix', type: 'plastix' },
      { name: 'Pluim', type: 'pluimgiftcard' },
      { name: 'Illicado Gift Card', type: 'prosodie_illicado' },
      { name: 'RatePay Invoice', type: 'ratepay' },
      { name: 'Rob Peetoom Giftcard', type: 'robpeetoomgiftcard' },
      { name: 'Shoes&Accessories Cadeau', type: 'sagiftcard' },
      { name: 'Score Giftcard', type: 'scoregiftcard' },
      { name: 'Premium SMS', type: 'sms' },
      { name: 'SVS', type: 'svs' },
      { name: 'TCS Test GiftCard', type: 'tcstestgiftcard' },
      { name: 'The Sting Giftcard', type: 'thestinggiftcard' },
      { name: 'Ukash', type: 'ukash' },
      { name: 'UnionPay', type: 'unionpay' },
      { name: 'Valuelink', type: 'valuelink' },
      { name: 'V&D Cadeaukaart', type: 'vdcadeaucard' },
      { name: 'Visa Checkout', type: 'visacheckout' },
      { name: 'VVV Cadeaubon', type: 'vvvcadeaubon' },
      { name: 'Webshop Giftcard', type: 'webshopgiftcard' },
      { name: 'WE Fashion Giftcard', type: 'wefashiongiftcard' },
      { name: 'Western Union', type: 'westernunion' },
      { name: 'Winkel Cheque', type: 'winkelcheque' },
      { name: 'Your Gift', type: 'yourgift' },
    ],
    storedPaymentMethods: [
      {
        brand: 'visa',
        expiryMonth: '10',
        expiryYear: '30',
        holderName: 'John Smith',
        id: '7219687191761347',
        lastFour: '1111',
        name: 'VISA',
        shopperEmail: 'john.smith@example.com',
        supportedRecurringProcessingModels: ['CardOnFile', 'Subscription', 'UnscheduledCardOnFile'],
        type: 'scheme',
      },
    ],
  },
} as const

export const PostPaymentsApplepayExample = {
  summary: 'Make an Apple Pay payment',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: { type: 'applepay', applePayToken: 'VNRWtuNlNEWkRCSm1xWndjMDFFbktkQU...' },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsCard3dSecure2WebExample = {
  summary: 'Make a card payment with 3D Secure 2 native authentication',
  value: {
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_ORDER_NUMBER',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4035501428146300',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
      holderName: 'John Smith',
    },
    authenticationData: { threeDSRequestData: { nativeThreeDS: 'preferred' } },
    billingAddress: {
      country: 'US',
      city: 'New York',
      street: 'Redwood Block',
      houseNumberOrName: '37C',
      stateOrProvince: 'NY',
      postalCode: '10039',
    },
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
    browserInfo: {
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.110 Safari/537.36',
      acceptHeader:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
      language: 'nl-NL',
      colorDepth: 24,
      screenHeight: 723,
      screenWidth: 1536,
      timeZoneOffset: 0,
      javaEnabled: true,
    },
    channel: 'Web',
    origin: 'https://your-company.example.com',
    returnUrl: 'https://your-company.example.com/checkout/',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsCard3dSecure2Web200Example = {
  summary:
    'Successful payment with 3D Secure 2 native authentication, using encrypted card details',
  value: {
    resultCode: 'IdentifyShopper',
    action: {
      paymentData: 'Ab02b4c0!BQABAgCuZFJrQOjSsl\\/zt+...',
      paymentMethodType: 'scheme',
      authorisationToken: 'Ab02b4c0!BQABAgAvrX03p...',
      subtype: 'fingerprint',
      token: 'eyJ0aHJlZURTTWV0aG9kTm90aWZpY...',
      type: 'threeDS2',
    },
  },
} as const

export const PostPaymentsCard3dSecureRedirectExample = {
  summary: 'Make a card payment with 3D Secure redirect authentication',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      number: '4212345678901237',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
      cvc: '737',
    },
    browserInfo: {
      userAgent: 'Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.9) Gecko/2008052912 Firefox/3.0',
      acceptHeader: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      javaEnabled: true,
      colorDepth: 10,
      screenHeight: 2000,
      screenWidth: 3000,
      timeZoneOffset: 5,
      language: 'en',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsCard3dSecureRedirect200Example = {
  summary: 'Successful payment with 3D Secure redirect authentication',
  value: {
    additionalData: {
      cardSummary: '5454',
      'threeds2.threeDS2ResponseData.messageVersion': '2.1.0',
      'threeds2.threeDS2Token': 'R5CZ2NWPJTGV9D82...',
      'threeds2.threeDSServerTransID': '8835538461311270...',
      cardBin: '545454',
      'threeds2.cardEnrolled': 'true',
      paymentMethod: 'mc',
      cardPaymentMethod: 'mc',
      fundingSource: 'CREDIT',
      merchantReference: 'Your order number',
      issuerBin: '54545454',
      'threeds2.threeDSMethodURL':
        'https://pal-test.adyen.com/threeds2simulator/acs/startMethod.shtml',
      cardIssuingCountry: 'PL',
    },
    pspReference: 'JLCMPCQ8HXSKGK82',
    resultCode: 'RedirectShopper',
    action: {
      paymentMethodType: 'scheme',
      url: 'https://checkoutshopper-test.adyen.com/checkoutshopper/threeDS/redirect...',
      method: 'GET',
      type: 'redirect',
    },
  },
} as const

export const PostPaymentsCardDirectExample = {
  summary: 'Make a card payment with unencrypted card details',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
      cvc: '737',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsCardDirect200Example = {
  summary: 'Successful card payment with unencrypted card details',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '044925',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VEP3H',
    },
    pspReference: '993617895204576J',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
} as const

export const PostPaymentsCardSecuredfieldsExample = {
  summary: 'Make a card payment',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsCardSecuredfields200Example = {
  summary: 'Successful card payment',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '065696',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VIE9N',
    },
    pspReference: '993617895215577D',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
} as const

export const PostPaymentsDetails00RedirectExample = {
  summary: 'Submit the redirect result',
  description: 'Example request when submitting a redirect result',
  value: { details: { redirectResult: 'X6XtfGC3!Y...' } },
} as const

export const PostPaymentsDetails00Redirect200Example = {
  summary: 'Payment authorised',
  description: 'Example response when submitting the redirect result',
  value: { resultCode: 'Authorised', pspReference: 'V4HZ4RBFJGXXGN82' },
} as const

export const PostPaymentsDetails3dSecure2NativeExample = {
  summary: 'Submit 3D Secure 2 authentication result',
  value: { details: { threeDSResult: 'eyJ0cmFuc1N0YXR1cyI6IlkifQ==' } },
} as const

export const PostPaymentsEnableOneClickSFExample = {
  summary: 'Tokenize card details for one-click payments',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storePaymentMethod: true,
    shopperInteraction: 'Ecommerce',
    recurringProcessingModel: 'CardOnFile',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsEnableOneClickSF200Example = {
  summary: 'Card details tokenized for one-click payments',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '082338',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VC172',
      'tokenization.shopperReference': 'YOUR_SHOPPER_REFERENCE',
      'tokenization.storedPaymentMethodId': 'M5N7TQ4TG5PFWR50',
      'tokenization.store.operationType': 'created',
    },
    pspReference: '993617895195570C',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
} as const

export const PostPaymentsGooglepayExample = {
  summary: 'Make a Google Pay payment',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'paywithgoogle',
      googlePayToken: '==Payload as retrieved from Google Pay response==',
    },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YourMerchantAccount',
  },
} as const

export const PostPaymentsIdealExample = {
  summary: 'Make an iDEAL payment',
  value: {
    amount: { currency: 'EUR', value: 1000 },
    reference: 'Your order number',
    paymentMethod: { type: 'ideal' },
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsIdeal200Example = {
  summary: 'Successful iDEAL payment',
  value: {
    resultCode: 'RedirectShopper',
    action: {
      paymentMethodType: 'ideal',
      url: 'https://test.adyen.com/hpp/checkout.shtml?u=redirectIdeal&p=eJxtUl1zmzAQ-DXwZgaB*XrQg0Nwg2s3DTVtJy8ZRbqAYlsikmCMf30FddNMpzOak2bvZm-3Ts*KCJZLBpgzIEeX9kqBoOMMFXXlcq17UCXDCAXIPYGiLRFmRanshcF70GZ3xd6TpTDQKGK4FJ4ZO8D5XZF-vq-3T5*KL0VV5v*tHEBpe*Pob5cKXmBSA1gbxUXzIWF6JW6JITjLUIySNItQliVxsH6v*cYbnNSHZsMfcydYr8SrE9yY7HRjavMAlyyIjhuK*tzszj9ew-uHrN854a3bkfEE1uBp9od833cV6Lra4taYzglXlsueo6Tk2EptLJL6qW8h2gI9yN7oVnYdKItoUAOnoO3z62-aUlB5sk4qYFwBNTYzoD9015odmFYyJ1z-M2yr7uO4nSBW8xisNpua1NlG0SQwmiTaMMpeLWzDjojRs-cMep7natDTrL*TI2fcjDjwA7Twlws-3aPYOkKZDVH26F69THtShE57woUlmpSBqw9czP*k65*9IfCuq0jiJElQGi69Szn8DPebmKXDWATt6vxEWduea7*sLy-Lt*1bcbctGhgZk78A5S7dyQ',
      method: 'GET',
      type: 'redirect',
    },
  },
} as const

export const PostPaymentsKlarnaExample = {
  summary: 'Make a Klarna payment',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_REFERENCE',
    paymentMethod: { type: 'klarna' },
    amount: { currency: 'SEK', value: 1000 },
    shopperLocale: 'en_US',
    countryCode: 'SE',
    telephoneNumber: '+46 840 839 298',
    shopperEmail: 'youremail@email.com',
    shopperName: { firstName: 'Testperson-se', lastName: 'Approved' },
    shopperReference: 'YOUR_UNIQUE_SHOPPER_ID_IOfW3k9G2PvXFu2j',
    billingAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    deliveryAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    returnUrl: 'https://www.your-company.example.com/...',
    lineItems: [
      {
        quantity: 1,
        amountExcludingTax: 331,
        taxPercentage: 2100,
        description: 'Shoes',
        id: 'Item #1',
        taxAmount: 69,
        amountIncludingTax: 400,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
      {
        quantity: 2,
        amountExcludingTax: 248,
        taxPercentage: 2100,
        description: 'Socks',
        id: 'Item #2',
        taxAmount: 52,
        amountIncludingTax: 300,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
    ],
  },
} as const

export const PostPaymentsOnDemandTopUpFromTransferInstrumentExample = {
  summary: 'Top up your balance account on-demand from your transfer instrument',
  value: {
    paymentMethod: {
      type: 'sepadirectdebit',
      transferInstrumentId: 'SE00000000000000000000001',
      iban: 'IBAN_OF_TRANSFER_INSTRUMENT',
      ownerName: 'John Smith',
    },
    amount: { value: 10000, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 10000 },
        type: 'TopUp',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the top-up.',
        description: 'Your description for the top-up.',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the transaction fees.',
        description: 'Your description for the transaction fees.',
      },
    ],
  },
} as const

export const PostPaymentsOnDemandTopUpFromTransferInstrument200Example = {
  summary: 'Successful top-up to your balance account from your transfer instrument',
  value: {
    additionalData: {
      'sepadirectdebit.dateOfSignature': '2024-05-02',
      'sepadirectdebit.mandateId': 'FJM726V375BV9D82',
      'sepadirectdebit.sequenceType': 'Recurring',
    },
    pspReference: 'QFQTPCQ8HXSKGK82',
    resultCode: 'Authorised',
  },
} as const

export const PostPaymentsOnDemandTopUpVisaExample = {
  summary: 'Top up your balance account on-demand using a Visa credit card',
  value: {
    paymentMethod: {
      type: 'scheme',
      number: '4111111111111111',
      cvc: '737',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    amount: { value: 10000, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 10000 },
        type: 'TopUp',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the top-up.',
        description: 'Your description for the top-up.',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the transaction fees.',
        description: 'Your description for the transaction fees.',
      },
    ],
  },
} as const

export const PostPaymentsOnDemandTopUpVisa200Example = {
  summary: 'Successful top-up to your balance account using a Visa credit card',
  value: {
    additionalData: {
      cardBin: '411111',
      cardHolderName: 'John Smith',
      cardIssuingCountry: 'NL',
      cardIssuingCurrency: 'EUR',
      cardPaymentMethod: 'visa',
      cardProductId: 'A',
      cardSummary: '1111',
      issuerBin: '41111111',
    },
    pspReference: 'WNV97K8PPLC52VT5',
    resultCode: 'Authorised',
  },
} as const

export const PostPaymentsOneclickSecuredfieldsExample = {
  summary: 'Make a one-click payment with a token and CVV',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      storedPaymentMethodId: '8416038790273850',
      encryptedSecurityCode: 'adyenjs_0_1_18$MT6ppy0FAMVMLH...',
    },
    shopperReference: 'YOUR_UNIQUE_SHOPPER_ID_6738oneoff',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperInteraction: 'ContAuth',
    recurringProcessingModel: 'CardOnFile',
  },
} as const

export const PostPaymentsPaymentPspReferenceAmountUpdatesAmountUpdateExample = {
  summary: 'Update the amount of an authorized payment',
  description: 'Example request to update the amount of a payment',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { currency: 'EUR', value: 2500 },
    reference: 'YOUR_UNIQUE_REFERENCE',
  },
} as const

export const PostPaymentsPaymentPspReferenceAmountUpdatesAmountUpdate201Example = {
  summary: 'Amount update requested',
  description: 'Example response when an amount update was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { currency: 'EUR', value: 2500 },
  },
} as const

export const PostPaymentsPaymentPspReferenceCancelsCancelWithPspReferenceExample = {
  summary: 'Cancel payment using a PSP reference',
  description: 'Example cancel request with a PSP reference',
  value: { reference: 'YOUR_UNIQUE_REFERENCE', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
} as const

export const PostPaymentsPaymentPspReferenceCancelsCancelWithPspReference201Example = {
  summary: 'Refund requested',
  description: 'Example response when a refund was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
  },
} as const

export const PostPaymentsPaymentPspReferenceCapturesCaptureExample = {
  summary: 'Capture an authorized payment',
  description: 'Example capture request',
  value: {
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 2000, currency: 'EUR' },
  },
} as const

export const PostPaymentsPaymentPspReferenceCapturesCapture201Example = {
  summary: 'Capture requested',
  description: 'Example response when a capture was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { value: 2000, currency: 'EUR' },
  },
} as const

export const PostPaymentsPaymentPspReferenceCapturesSplitBalanceplatformExample = {
  summary: 'Capture and split an authorized payment between balance accounts',
  description: 'Example capture request',
  value: {
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 2000, currency: 'USD' },
    platformChargebackLogic: {
      behavior: 'deductFromOneBalanceAccount',
      targetAccount: 'BA00000000000000000000001',
      costAllocationAccount: 'BA00000000000000000000001',
    },
    splits: [
      {
        amount: { value: 1500 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 500 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
      },
    ],
  },
} as const

export const PostPaymentsPaymentPspReferenceCapturesSplitBalanceplatform201Example = {
  summary: 'Capture requested and split between balance accounts',
  description: 'Example response when a capture was requested and split between balance accounts',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { value: 2000, currency: 'USD' },
    platformChargebackLogic: {
      behavior: 'deductFromOneBalanceAccount',
      costAllocationAccount: 'BA00000000000000000000001',
      targetAccount: 'BA00000000000000000000001',
    },
    splits: [
      {
        amount: { value: 1500 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 500 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
      },
    ],
  },
} as const

export const PostPaymentsPaymentPspReferenceCapturesSplitClassicExample = {
  summary: 'Capture and split an authorized payment in the Classic Platforms integration',
  description: 'Example capture request',
  value: {
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 2000, currency: 'USD' },
    splits: [
      {
        account: '8816080397613514',
        amount: { value: 1500 },
        reference: 'Your reference for the sale amount.',
        type: 'MarketPlace',
      },
      {
        amount: { value: 500 },
        reference: 'Your reference for the commission.',
        type: 'Commission',
      },
    ],
  },
} as const

export const PostPaymentsPaymentPspReferenceCapturesSplitClassic201Example = {
  summary: 'Capture requested and split in the Classic Platforms integration',
  description: 'Example response when a capture was requested in the Classic Platforms integration',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { value: 2000, currency: 'USD' },
    splits: [
      {
        account: '8816080397613514',
        amount: { value: 1500 },
        reference: 'Your reference for the sale amount.',
        type: 'MarketPlace',
      },
      {
        amount: { value: 500 },
        reference: 'Your reference for the commission.',
        type: 'Commission',
      },
    ],
  },
} as const

export const PostPaymentsPaymentPspReferenceRefundsRefundExample = {
  summary: 'Refund a payment',
  description: 'Example refund request',
  value: {
    amount: { currency: 'EUR', value: 2500 },
    reference: 'YOUR_UNIQUE_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsPaymentPspReferenceRefundsRefund201Example = {
  summary: 'Refund requested',
  description: 'Example response when a refund was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
    amount: { currency: 'EUR', value: 2500 },
  },
} as const

export const PostPaymentsPaymentPspReferenceReversalsReversalExample = {
  summary: 'Reverse (cancel or refund) a payment',
  description: 'Example request to reverse a payment',
  value: { reference: 'YOUR_UNIQUE_REFERENCE', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
} as const

export const PostPaymentsPaymentPspReferenceReversalsReversal201Example = {
  summary: 'Payment reversal requested',
  description: 'Example response when a payment reversal was requested',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    paymentPspReference: '993617894903480A',
    reference: 'YOUR_UNIQUE_REFERENCE',
    pspReference: '993617894906488A',
    status: 'received',
  },
} as const

export const PostPaymentsSplitBalanceplatformExample = {
  summary: 'Split a payment between balance accounts',
  value: {
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    amount: { value: 40000, currency: 'USD' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    platformChargebackLogic: {
      behavior: 'deductFromOneBalanceAccount',
      targetAccount: 'BA00000000000000000000001',
      costAllocationAccount: 'BA00000000000000000000001',
    },
    splits: [
      {
        amount: { value: 39600 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 400 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        type: 'PaymentFee',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
      },
    ],
  },
} as const

export const PostPaymentsSplitBalanceplatform200Example = {
  summary: 'Payment split between balance accounts',
  value: {
    additionalData: {
      refusalReasonRaw: 'AUTHORISED',
      eci: 'N/A',
      acquirerAccountCode: 'YOUR_ACQUIRER_ACCOUNT',
      xid: 'N/A',
      threeDAuthenticated: 'false',
      paymentMethodVariant: 'visa',
      issuerBin: '41111111',
      payoutEligible: 'Y',
      fraudManualReview: 'false',
      threeDOffered: 'false',
      threeDOfferedResponse: 'N/A',
      authorisationMid: '50',
      fundsAvailability: 'I',
      authorisedAmountCurrency: 'USD',
      threeDAuthenticatedResponse: 'N/A',
      avsResultRaw: '5',
      'retry.attempt1.rawResponse': 'AUTHORISED',
      paymentMethod: 'visa',
      avsResult: '5 No AVS data provided',
      cardSummary: '1111',
      'retry.attempt1.avsResultRaw': '5',
      networkTxReference: '777718270854480',
      expiryDate: '3/2030',
      cavvAlgorithm: 'N/A',
      cardBin: '411111',
      alias: '8915844059375211',
      cvcResultRaw: 'M',
      merchantReference: 'YOUR_ORDER_NUMBER',
      acquirerReference: 'YOUR_ACQUIRER_REFERENCE',
      cardIssuingCountry: 'NL',
      liabilityShift: 'false',
      fraudResultType: 'GREEN',
      authCode: '035450',
      cardHolderName: 'John Smith',
      isCardCommercial: 'unknown',
      PaymentAccountReference: '6006491286999921374...',
      'retry.attempt1.acquirerAccount': 'YOUR_ACQUIRER_ACCOUNT',
      cardIssuingBank: 'ISSUING_BANK_CUSTOMER',
      'retry.attempt1.acquirer': 'YOUR_ACQUIRER_CODE',
      authorisedAmountValue: '40000',
      issuerCountry: 'NL',
      cvcResult: '1 Matches',
      'retry.attempt1.responseCode': 'Approved',
      aliasType: 'Default',
      'retry.attempt1.shopperInteraction': 'Ecommerce',
      cardPaymentMethod: 'visa',
      acquirerCode: 'YOUR_ACQUIRER_CODE',
    },
    pspReference: 'PPKFQ89R6QRXGN82',
    resultCode: 'Authorised',
    amount: { currency: 'USD', value: 40000 },
    donationToken: '81234567890123456...',
    merchantReference: 'YOUR_ORDER_NUMBER',
  },
} as const

export const PostPaymentsSplitClassicExample = {
  summary: 'Split a payment in a Classic Platforms integration',
  value: {
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    amount: { value: 6200, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 6000 },
        type: 'MarketPlace',
        account: '151272963',
        reference: '6124145',
        description: 'Porcelain Doll: Eliza (20cm)',
      },
      { amount: { value: 200 }, type: 'Commission', reference: '6124146' },
    ],
  },
} as const

export const PostPaymentsSubscriptionFirstTransactionExample = {
  summary: 'Tokenize card details for a subscription',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
    },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    storePaymentMethod: true,
    shopperInteraction: 'Ecommerce',
    recurringProcessingModel: 'Subscription',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostPaymentsSubscriptionFirstTransaction200Example = {
  summary: 'Card details tokenized for a subscription',
  value: {
    additionalData: {
      cvcResult: '1 Matches',
      authCode: '098871',
      avsResult: '4 AVS not supported for this card type',
      avsResultRaw: '4',
      cvcResultRaw: 'M',
      refusalReasonRaw: 'AUTHORISED',
      acquirerCode: 'TestPmmAcquirer',
      acquirerReference: '8PQMP9VD896',
      'tokenization.shopperReference': 'YOUR_SHOPPER_REFERENCE',
      'tokenization.storedPaymentMethodId': 'M5N7TQ4TG5PFWR50',
      'tokenization.store.operationType': 'created',
    },
    pspReference: '993617895199574A',
    resultCode: 'Authorised',
    merchantReference: 'string',
  },
} as const

export const PostPaymentsSubscriptionPaymentExample = {
  summary: 'Make a subscription payment with a token',
  value: {
    amount: { currency: 'USD', value: 1000 },
    reference: 'Your order number',
    paymentMethod: { type: 'scheme', storedPaymentMethodId: 'M5N7TQ4TG5PFWR50' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    returnUrl: 'https://your-company.example.com/...',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperInteraction: 'ContAuth',
    recurringProcessingModel: 'Subscription',
  },
} as const

export const PostPaypalUpdateOrderAdvancedWithDeliveryExample = {
  summary: 'Update a PayPal order with delivery methods in an Advanced flow integration',
  value: {
    pspReference: 'DZ4DPSHB4WD2WN82',
    paymentData: 'po7XZ...',
    amount: { currency: 'EUR', value: 12000 },
    deliveryMethods: [
      {
        reference: '1',
        description: 'Express Shipping',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 1000 },
        selected: true,
      },
      {
        reference: '2',
        description: 'Standard Ground',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 500 },
        selected: false,
      },
    ],
  },
} as const

export const PostPaypalUpdateOrderAdvancedWithDelivery200Example = {
  summary: 'Order updated with delivery methods in an Advanced flow integration',
  value: { paymentData: 'po7XZ...', status: 'success' },
} as const

export const PostPaypalUpdateOrderAdvancedWithoutDeliveryExample = {
  summary: 'Update a PayPal order in an Advanced flow integration',
  value: {
    pspReference: 'HWL5D5BDLSGLNK82',
    paymentData: 'kly45P...',
    amount: { currency: 'EUR', value: 1200 },
  },
} as const

export const PostPaypalUpdateOrderAdvancedWithoutDelivery200Example = {
  summary: 'Order updated with delivery methods in an Advanced flow integration',
  value: { paymentData: 'kly45P...', status: 'success' },
} as const

export const PostPaypalUpdateOrderSessionsWithDeliveryExample = {
  summary: 'Update a PayPal order with delivery methods in a Sessions flow integration',
  value: {
    sessionId: 'CS12345679',
    paymentData: 'ey4YZ...',
    amount: { currency: 'EUR', value: 12000 },
    deliveryMethods: [
      {
        reference: '1',
        description: 'Express Shipping',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 1000 },
        selected: true,
      },
      {
        reference: '2',
        description: 'Standard Ground',
        type: 'Shipping',
        amount: { currency: 'EUR', value: 500 },
        selected: false,
      },
    ],
  },
} as const

export const PostPaypalUpdateOrderSessionsWithDelivery200Example = {
  summary: 'Order updated with delivery methods in a Sessions flow integration',
  value: { paymentData: 'ey4YZ...', status: 'success' },
} as const

export const PostPaypalUpdateOrderSessionsWithoutDeliveryExample = {
  summary: 'Update a PayPal order in a Sessions flow integration',
  value: {
    sessionId: 'CS12345679',
    paymentData: 'em9YZ...',
    amount: { currency: 'EUR', value: 8700 },
  },
} as const

export const PostPaypalUpdateOrderSessionsWithoutDelivery200Example = {
  summary: 'Order updated in a Sessions flow integration',
  value: { paymentData: 'em9YZ...', status: 'success' },
} as const

export const PostSessions00SuccessExample = {
  summary: 'Create a payment session',
  description: 'Example request for creating a payment session',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { value: 100, currency: 'EUR' },
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    reference: 'YOUR_PAYMENT_REFERENCE',
    countryCode: 'NL',
  },
} as const

export const PostSessions00Success201Example = {
  summary: 'Payment session created Success.',
  description: 'Example response for creating a payment session',
  value: {
    amount: { currency: 'EUR', value: 100 },
    countryCode: 'NL',
    expiresAt: '2022-01-11T13:53:18+01:00',
    id: 'CS451F2AB1ED897A94',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_PAYMENT_REFERENCE',
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    sessionData: 'Ab02b4c0!BQABAgBfYI29...',
  },
} as const

export const PostSessions01KlarnaExample = {
  summary: 'Create a payment session including Klarna fields',
  description:
    'Example request for creating a payment session when Klarna is one of the available payment methods',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_REFERENCE',
    amount: { currency: 'SEK', value: 1000 },
    shopperLocale: 'en_US',
    countryCode: 'SE',
    telephoneNumber: '+46 840 839 298',
    shopperEmail: 'youremail@email.com',
    shopperName: { firstName: 'Testperson-se', lastName: 'Approved' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    billingAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    deliveryAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    dateOfBirth: '1996-09-04',
    socialSecurityNumber: '0108',
    returnUrl: 'https://example.org',
    lineItems: [
      {
        quantity: 1,
        amountExcludingTax: 331,
        taxPercentage: 2100,
        description: 'Shoes',
        id: 'Item #1',
        taxAmount: 69,
        amountIncludingTax: 400,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
      {
        quantity: 2,
        amountExcludingTax: 248,
        taxPercentage: 2100,
        description: 'Socks',
        id: 'Item #2',
        taxAmount: 52,
        amountIncludingTax: 300,
        productUrl: 'URL_TO_PURCHASED_ITEM',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
      },
    ],
  },
} as const

export const PostSessions01Klarna201Example = {
  summary: 'Payment session created for a Klarna payment  Success.',
  description: 'Example ',
  value: {
    amount: { currency: 'SEK', value: 1000 },
    billingAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    countryCode: 'SE',
    dateOfBirth: '1996-09-04T02:00:00+02:00',
    deliveryAddress: {
      city: 'Ankeborg',
      country: 'SE',
      houseNumberOrName: '1',
      postalCode: '12345',
      street: 'Stargatan',
    },
    expiresAt: '2022-01-11T13:57:52+01:00',
    id: 'CSC52E9932D39ADAF3',
    lineItems: [
      {
        amountExcludingTax: 331,
        amountIncludingTax: 400,
        description: 'Shoes',
        id: 'Item #1',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
        productUrl: 'URL_TO_PURCHASED_ITEM',
        quantity: 1,
        taxAmount: 69,
        taxPercentage: 2100,
      },
      {
        amountExcludingTax: 248,
        amountIncludingTax: 300,
        description: 'Socks',
        id: 'Item #2',
        imageUrl: 'URL_TO_PICTURE_OF_PURCHASED_ITEM',
        productUrl: 'URL_TO_PURCHASED_ITEM',
        quantity: 2,
        taxAmount: 52,
        taxPercentage: 2100,
      },
    ],
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_REFERENCE',
    returnUrl: 'https://example.org',
    shopperEmail: 'youremail@email.com',
    shopperLocale: 'en_US',
    shopperName: { firstName: 'Testperson-se', lastName: 'Approved' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    socialSecurityNumber: '0108',
    telephoneNumber: '+46 840 839 298',
    sessionData: 'Ab02b4c0!BQABAgBfYI29...',
  },
} as const

export const PostSessionsEnableOneClickExample = {
  summary: 'Tokenize card details for one-click payments without asking shopper',
  description:
    'Example request for tokenizing card details for one-click payments without asking shopper',
  value: {
    merchantAccount: 'TestMerchantCheckout',
    amount: { value: 100, currency: 'EUR' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    reference: 'YOUR_PAYMENT_REFERENCE',
    countryCode: 'NL',
    storePaymentMethodMode: 'enabled',
    shopperInteraction: 'Ecommerce',
    recurringProcessingModel: 'CardOnFile',
  },
} as const

export const PostSessionsEnableOneClick201Example = {
  summary: "Shopper's payment details tokenized",
  description: "Example response for tokenizing the shopper's payment details",
  value: {
    amount: { currency: 'EUR', value: 100 },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    countryCode: 'NL',
    expiresAt: '2022-01-11T13:56:05+01:00',
    id: 'FJM726V375BV9D82',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    recurringProcessingModel: 'CardOnFile',
    reference: 'YOUR_PAYMENT_REFERENCE',
    returnUrl: 'https://your-company.example.com/checkout?shopperOrder=12xy..',
    shopperInteraction: 'Ecommerce',
    storePaymentMethod: true,
    sessionData: 'Ab02b4c0!BQABAgBfYI29...',
  },
} as const

export const PostSessionsSplitExample = {
  summary: 'Split a payment between balance accounts',
  value: {
    amount: { value: 40000, currency: 'USD' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    returnUrl: 'https://your-company.example.com/...',
    splits: [
      {
        amount: { value: 39200 },
        type: 'BalanceAccount',
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the sale amount',
        description: 'Your description for the sale amount',
      },
      {
        amount: { value: 400 },
        type: 'Commission',
        reference: 'Your reference for the commission',
        description: 'Your description for the commission',
      },
      {
        amount: { value: 400 },
        account: 'BA00000000000000000000001',
        reference: 'Your reference for the fees',
        description: 'Your description for the fees',
        type: 'PaymentFee',
      },
    ],
  },
} as const

export const PostSessionsSplit201Example = {
  summary: 'Payment split between balance accounts',
  value: {
    amount: { currency: 'USD', value: 40000 },
    expiresAt: '2023-06-26T11:01:55+02:00',
    id: 'CSFCBC80570618EF2C',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_ORDER_NUMBER',
    returnUrl: 'https://your-company.example.com/...',
    shopperLocale: 'en-US',
    splits: [
      {
        account: 'BA00000000000000000000001',
        amount: { value: 39200 },
        description: 'Your description for the sale amount',
        reference: 'Your reference for the sale amount',
        type: 'BalanceAccount',
      },
      {
        amount: { value: 400 },
        description: 'Your description for the commission',
        reference: 'Your reference for the commission',
        type: 'Commission',
      },
      {
        amount: { value: 400 },
        account: 'BA00000000000000000000001',
        description: 'Your description for the fees',
        reference: 'Your reference for the fees',
        type: 'PaymentFee',
      },
    ],
    mode: 'embedded',
    sessionData: 'Ab02b4c0!BQABAgCjTErwAztqXSFTiZtxZMjRLYkoGbPkmvCvDX1',
  },
} as const

export const PostStoredPaymentMethodsEncryptedCardDetailsExample = {
  summary: 'Store encrypted card details for subscription payments',
  description: 'Example request for storing encrypted card details for subscription payments',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    paymentMethod: {
      type: 'scheme',
      encryptedCardNumber: 'test_4111111111111111',
      encryptedExpiryMonth: 'test_03',
      encryptedExpiryYear: 'test_2030',
      encryptedSecurityCode: 'test_737',
      holderName: 'John Smith',
    },
    recurringProcessingModel: 'Subscription',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
  },
} as const

export const PostStoredPaymentMethodsEncryptedCardDetails201Example = {
  summary: 'Card details stored',
  description: 'Example for a successful response to store encrypted card details',
  value: {
    expiryMonth: '03',
    expiryYear: '2030',
    holderName: 'John Smith',
    id: 'KHQC5N7G84BLNK43',
    lastFour: '1111',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    type: 'scheme',
  },
} as const

export const PostStoredPaymentMethodsUnencryptedCardDetailsExample = {
  summary: 'Store unencrypted card details for subscription payments',
  description: 'Example request for storing encrypted card details for subscription payments',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    paymentMethod: {
      type: 'scheme',
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    recurringProcessingModel: 'Subscription',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
  },
} as const

export const PostStoredPaymentMethodsUnencryptedCardDetails201Example = {
  summary: 'Card details stored',
  description: 'Example for a successful response to store unencrypted card details',
  value: {
    expiryMonth: '03',
    expiryYear: '2030',
    holderName: 'John Smith',
    id: 'KHQC5N7G84BLNK43',
    lastFour: '1111',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    type: 'scheme',
  },
} as const
