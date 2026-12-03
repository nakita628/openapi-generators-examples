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

export const PostAdjustAuthorisationAdjustAuthorisationExample = {
  summary: 'Increases or decreases the authorised amount',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { currency: 'USD', value: 1700 },
    reference: 'YourModificationReference',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostAdjustAuthorisationAdjustAuthorisation200Example = {
  summary: "Example response for request 'adjustAuthorisation'",
  value: { pspReference: '851617892360718D', response: '[adjustAuthorisation-received]' },
} as const

export const PostAuthoriseAuthorise3dSecure2Example = {
  summary: 'Make a card payment with 3D Secure 2 native authentication',
  value: {
    amount: { currency: 'USD', value: 1500 },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE_NUMBER',
    threeDS2RequestData: {
      deviceChannel: 'browser',
      notificationURL: 'https://www.example.com/YOUR_3DS_NOTIFICATION_URL',
    },
    browserInfo: {
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.110 Safari/537.36',
      acceptHeader:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
      language: 'en',
      colorDepth: 24,
      screenHeight: 723,
      screenWidth: 1536,
      timeZoneOffset: 0,
      javaEnabled: false,
    },
    billingAddress: {
      country: 'US',
      city: 'New York',
      street: 'Redwood Block',
      houseNumberOrName: '37C',
      stateOrProvince: 'NY',
      postalCode: '10039',
    },
    accountInfo: { accountCreationDate: '2019-01-17T13:42:40+01:00' },
    shopperEmail: 's.hopper@test.com',
    shopperIP: '192.0.2.1',
    card: {
      cvc: '737',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
      number: '4917610000000000',
    },
  },
} as const

export const PostAuthoriseAuthorise3dsecureExample = {
  summary: 'Initiate a 3D Secure payment',
  value: {
    amount: { value: 1500, currency: 'EUR' },
    browserInfo: {
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.110 Safari/537.36',
      acceptHeader:
        'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
      language: 'en',
      colorDepth: 24,
      screenHeight: 723,
      screenWidth: 1536,
      timeZoneOffset: 0,
      javaEnabled: false,
    },
    card: {
      number: '5212345678901234',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostAuthoriseAuthoriseCardExample = {
  summary: 'Authorise a card payment',
  value: {
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    amount: { value: 1500, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostAuthoriseAuthoriseRecurringcontauthExample = {
  summary: 'Authorise a recurring payment',
  value: {
    amount: { value: 2000, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '61.294.12.12',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    selectedRecurringDetailReference: 'LATEST',
    recurring: { contract: 'RECURRING' },
    shopperInteraction: 'ContAuth',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostAuthoriseAuthoriseRecurringoneclickExample = {
  summary: 'Authorise a one-click payment',
  value: {
    amount: { value: 2000, currency: 'EUR' },
    card: { cvc: '737' },
    reference: 'YOUR_REFERENCE',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '61.294.12.12',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    selectedRecurringDetailReference: 'LATEST',
    recurring: { contract: 'ONECLICK' },
    shopperInteraction: 'Ecommerce',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostAuthoriseAuthoriseRecurringstoreExample = {
  summary: 'Store card details for recurring payments',
  value: {
    amount: { value: 2000, currency: 'EUR' },
    card: {
      number: '4111111111111111',
      expiryMonth: '03',
      expiryYear: '2030',
      cvc: '737',
      holderName: 'John Smith',
    },
    reference: 'YOUR_REFERENCE',
    shopperEmail: 's.hopper@test.com',
    shopperIP: '61.294.12.12',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    recurring: { contract: 'RECURRING' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostAuthoriseAuthoriseSplitExample = {
  summary: 'Split a payment between a sub-merchant and a platform account',
  value: {
    card: {
      number: '4111111111111111',
      cvc: '737',
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'John Smith',
    },
    amount: { value: 6200, currency: 'EUR' },
    reference: 'YOUR_ORDER_NUMBER',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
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

export const PostAuthorise3dAuthorise3dExample = {
  summary: 'Complete a 3D Secure payment',
  value: {
    md: '31h..........vOXek7w',
    paResponse: 'eNqtmF........wGVA4Ch',
    shopperIP: '61.294.12.12',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostAuthorise3ds2Authorise3ds2Example = {
  summary: 'Submit 3D Secure 2 authentication data to the issuer',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    amount: { currency: 'EUR', value: 1000 },
    reference: 'YOUR_ORDER_NUMBER',
    threeDS2RequestData: { deviceChannel: 'app', threeDSCompInd: 'Y' },
    threeDS2Token: '— - BINARY DATA - -',
  },
} as const

export const PostCancelCancelExample = {
  summary: 'Cancel an authorised payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    reference: 'YourModificationReference',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostCancelOrRefundCancelOrRefundExample = {
  summary: 'Cancel or refund a payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    reference: 'YourModificationReference',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostCancelOrRefundCancelOrRefund200Example = {
  summary: "Example response for request 'cancelOrRefund'",
  value: { pspReference: '851617892359708H', response: '[cancelOrRefund-received]' },
} as const

export const PostCaptureCaptureExample = {
  summary: 'Capture an authorised payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { value: 500, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostCaptureCapture200Example = {
  summary: "Example response for request 'capture'",
  value: { pspReference: '861617892359057J', response: '[capture-received]' },
} as const

export const PostDonateDonateExample = {
  summary: 'Create a payment for the specified donation',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { value: 500, currency: 'EUR' },
    reference: 'YOUR_DONATION_REFERENCE',
    donationAccount: 'AdyenGivingDemo',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostGetAuthenticationResultGetAuthenticationResultExample = {
  summary: 'Retrieve the authentication result after doing a 3D Secure authentication only',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', pspReference: '9935272408535455' },
} as const

export const PostRefundRefundExample = {
  summary: 'Refund a captured payment',
  value: {
    originalReference: 'COPY_PSP_REFERENCE_FROM_AUTHORISE_RESPONSE',
    modificationAmount: { value: 500, currency: 'EUR' },
    reference: 'YOUR_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostRefundRefund200Example = {
  summary: "Example response for request 'refund'",
  value: { pspReference: '861617892360059B', response: '[refund-received]' },
} as const

export const PostRetrieve3ds2ResultRetrieve3ds2ResultExample = {
  summary: 'Retrieve authentication details after doing a 3D Secure 2 authentication only',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', pspReference: '9935272408535455' },
} as const

export const PostTechnicalCancelTechnicalCancelExample = {
  summary: 'Cancel a payment without a PSP reference',
  value: {
    originalMerchantReference: 'YOUR_MERCHANT_REFERENCE',
    reference: 'YOUR_MODIFICATION_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostTechnicalCancelTechnicalCancel200Example = {
  summary: "Example response for request 'technicalCancel'",
  value: { pspReference: '881617892361436J', response: '[technical-cancel-received]' },
} as const

export const PostVoidPendingRefundVoidpendingrefundPspreferenceExample = {
  summary: 'Cancel a POS refund request with PSP reference before it has been completed',
  value: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT', originalReference: '9914748988390044' },
} as const

export const PostVoidPendingRefundVoidpendingrefundPspreference200Example = {
  summary: "Example response for request 'voidpendingrefund-pspreference'",
  value: { pspReference: '861617892360062F', response: '[voidPendingRefund-received]' },
} as const

export const PostVoidPendingRefundVoidpendingrefundTenderreferenceExample = {
  summary: 'Cancels a POS refund request with tender reference before it has been completed',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    tenderReference: '5Iw8001176969533005',
    uniqueTerminalId: 'VX820-123456789',
  },
} as const

export const PostVoidPendingRefundVoidpendingrefundTenderreference200Example = {
  summary: "Example response for request 'voidpendingrefund-tenderreference'",
  value: { pspReference: '881617892360409G', response: '[voidPendingRefund-received]' },
} as const
