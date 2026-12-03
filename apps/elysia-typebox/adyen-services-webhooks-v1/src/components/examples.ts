export const PostACHNOTIFICATIONOFCHANGEAchNotificationOfChangeExample = {
  summary: 'ACH_NOTIFICATION_OF_CHANGE example',
  value: {
    type: 'ach.notificationOfChange',
    version: '1',
    createdAt: '2021-01-01T01:00:00+01:00',
    environment: 'test',
    data: {
      pspReference: 'QFQTPCQ8HXSKGK82',
      shopperReference: 'YOUR_SHOPPER_REFERENCE',
      notificationOfChange: {
        reasonCode: 'C07',
        newBankAccountNumber: '987654321',
        newBranchCode: '12345',
        newBankAccountType: 'Checking',
      },
    },
  },
} as const

export const PostAUTHORISATIONAuthorisationExample = {
  summary: 'AUTHORISATION example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            'tokenization.shopperReference': 'YOUR_SHOPPER_REFERENCE',
            'tokenization.storedPaymentMethodId': 'M5N7TQ4TG5PFWR50',
            'tokenization.store.operationType': 'created',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'AUTHORISATION',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          paymentMethod: 'ach',
          operations: ['CANCEL', 'CAPTURE', 'REFUND'],
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'null',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostAUTHORISATIONADJUSTMENTAuthorisationAdjustmentExample = {
  summary: 'AUTHORISATION_ADJUSTMENT example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'AUTHORISATION_ADJUSTMENT',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostAUTORESCUEAutorescueExample = {
  summary: 'AUTORESCUE example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            'retry.rescueReference': '8826173525728789',
            merchantOrderReference: '8826173525728789',
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'AUTORESCUE',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostCANCELLATIONCancellationExample = {
  summary: 'CANCELLATION example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'CANCELLATION',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostCANCELAUTORESCUECancelAutorescueExample = {
  summary: 'CANCEL_AUTORESCUE example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: { hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...' },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'CANCEL_AUTORESCUE',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'No AutoRescue process for retry.rescueReference 8826173525728789',
          success: 'false',
        },
      },
    ],
  },
} as const

export const PostCANCELORREFUNDCancelOrRefundExample = {
  summary: 'CANCEL_OR_REFUND example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: { 'modification.action': 'cancel' },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'CANCEL_OR_REFUND',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostCAPTURECaptureExample = {
  summary: 'CAPTURE example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'CAPTURE',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostCAPTUREFAILEDCaptureFailedExample = {
  summary: 'CAPTURE_FAILED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            paymentMethodVariant: 'facilypay_3x',
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            shopperCountry: 'NL',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'CAPTURE_FAILED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'facilypay_3x',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Capture Failed',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostCHARGEBACKChargebackExample = {
  summary: 'CHARGEBACK example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            captureMerchantReference: 'shopperReferenceTest',
            chargebackReasonCode: ' 4853',
            InvoiceCreditorAccount: 'Creditor.AdyenInvoiceService',
            grossCurrency: 'EUR',
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            defensePeriodEndsAt: '2021-07-31T03:03:07+02:00',
            defendable: 'true',
            grossValue: '2000',
            modificationMerchantReferences: 'shopperReferenceTest',
            chargebackSchemeCode: 'mc',
            capturePspReference: '8636172945333378',
            paymentMethodVariant: 'mc',
            shopperReference: 'YOUR_SHOPPER_REFERENCE',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'CHARGEBACK',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'mc',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Payment.TxId=300000000524534724 dispute',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostCHARGEBACKREVERSEDChargebackReversedExample = {
  summary: 'CHARGEBACK_REVERSED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: { hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...' },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'CHARGEBACK_REVERSED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          paymentMethod: 'mc',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Fraudulent Processing of Transactions',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostDIRECTDEBITNOTICEOFCHANGENOTIFICATIONAchNoticeOfChangeExample = {
  summary: 'DIRECT_DEBIT_NOTICE_OF_CHANGE_NOTIFICATION ACH Direct Debit example',
  value: {
    type: 'ach.notificationOfChange',
    version: '1',
    createdAt: '2021-01-01T01:00:00+01:00',
    environment: 'test',
    data: {
      pspReference: 'QFQTPCQ8HXSKGK82',
      shopperReference: 'YOUR_SHOPPER_REFERENCE',
      notificationOfChange: {
        reasonCode: 'C07',
        newBankAccountNumber: '012345678901',
        newBranchCode: '021000021',
        newBankAccountType: 'Checking',
      },
    },
  },
} as const

export const PostDIRECTDEBITNOTICEOFCHANGENOTIFICATIONEftNoticeOfChangeExample = {
  summary: 'DIRECT_DEBIT_NOTICE_OF_CHANGE_NOTIFICATION EFT PAD example',
  value: {
    type: 'eft.notificationOfChange',
    version: '1',
    createdAt: '2021-01-01T01:00:00+01:00',
    environment: 'test',
    data: {
      pspReference: 'QFQTPCQ8HXSKGK82',
      shopperReference: 'YOUR_SHOPPER_REFERENCE',
      notificationOfChange: { newBankAccountNumber: '1234567', newBankLocationId: '00123004' },
    },
  },
} as const

export const PostDISPUTEDEFENSEPERIODENDEDDisputeDefensePeriodEndedExample = {
  summary: 'DISPUTE_DEFENSE_PERIOD_ENDED example',
  value: {
    live: 'true',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            chargebackReasonCode: '10.4',
            modificationMerchantReferences: '',
            chargebackSchemeCode: 'visa',
            disputeStatus: 'Lost',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'DISPUTE_DEFENSE_PERIOD_ENDED',
          eventDate: '2024-11-11T01:30:57+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_REFERENCE',
          originalReference: '9914444444444444',
          paymentMethod: 'visa',
          pspReference: '9915555555555555',
          reason: 'Other Fraud-Card Absent Environment',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostEXPIREExpireExample = {
  summary: 'EXPIRE example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'EXPIRE',
          eventDate: '2024-02-09T11:19:48+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostINFORMATIONSUPPLIEDInformationSuppliedExample = {
  summary: 'INFORMATION_SUPPLIED example',
  value: {
    live: 'true',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            chargebackReasonCode: '13.3',
            chargebackSchemeCode: 'visa',
            disputeStatus: 'Pending',
          },
          amount: { currency: 'USD', value: 10000 },
          eventCode: 'INFORMATION_SUPPLIED',
          eventDate: '2025-05-17T09:35:14+02:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          originalReference: '9914444444444444',
          merchantReference: 'YOUR_REFERENCE',
          paymentMethod: 'visa',
          pspReference: '9915555555555555',
          reason: 'Not as Described or Defective Merchandise/Services',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostISSUERCOMMENTSIssuerCommentsExample = {
  summary: 'ISSUER_COMMENTS example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            chargebackReasonCode: '13.3',
            chargebackSchemeCode: 'visa',
            'issuerComments.type': 'chargeback',
            'issuerComments.disputeAmountChangeReason': 'some_text',
            'issuerComments.cancellationMethod': 'some_text',
            'issuerComments.orderDetailsNotAsDescribed': 'some_text',
            'issuerComments.explanation': 'some_text',
            'issuerComments.damagedOrDefectiveOrderInfo': 'some_text',
            'issuerComments.howChAttemptReturnAndDispOfMerchandise': 'some_text',
            'issuerComments.whatWasNotReceived': 'some_text',
            'issuerComments.cancellationDate': 'date_of_cancellation',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'ISSUER_COMMENTS',
          eventDate: '2025-05-17T09:35:14+02:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          originalReference: '9914444444444444',
          merchantReference: 'YOUR_REFERENCE',
          paymentMethod: 'visa',
          pspReference: '9915555555555555',
          reason: 'Not as Described or Defective Merchandise/Services',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostISSUERRESPONSETIMEFRAMEEXPIREDIssuerResponseTimeframeExpiredExample = {
  summary: 'ISSUER_RESPONSE_TIMEFRAME_EXPIRED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            chargebackReasonCode: '13.1',
            chargebackSchemeCode: 'visa',
            modificationMerchantReferences: '',
            disputeStatus: 'Won',
          },
          amount: { currency: 'USD', value: 10000 },
          eventCode: 'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
          eventDate: '2021-05-19T09:35:14+02:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          originalReference: '9914444444444444',
          merchantReference: 'YOUR_REFERENCE',
          paymentMethod: 'visa',
          pspReference: '9915555555555555',
          reason: 'Merchandise/Services Not Received',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostMANUALREVIEWACCEPTManualReviewAcceptExample = {
  summary: 'MANUAL_REVIEW_ACCEPT example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            paymentMethodVariant: 'scheme',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'MANUAL_REVIEW_ACCEPT',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'expire',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostMANUALREVIEWREJECTManualReviewRejectExample = {
  summary: 'MANUAL_REVIEW_REJECT example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            paymentMethodVariant: 'visa',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'MANUAL_REVIEW_REJECT',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'expire',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostNOTIFICATIONOFCHARGEBACKNotificationOfChargebackExample = {
  summary: 'NOTIFICATION_OF_CHARGEBACK example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            captureMerchantReference: 'shopperReferenceTest',
            chargebackReasonCode: ' 4853',
            grossCurrency: 'EUR',
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            defensePeriodEndsAt: '2021-07-31T03:03:08+02:00',
            defendable: 'false',
            grossValue: '2000',
            modificationMerchantReferences: 'YourModificationReference,shopperReferenceTest',
            chargebackSchemeCode: 'mc',
            capturePspReference: '8536173024791891',
            autoDefended: 'true',
            paymentMethodVariant: 'mc',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'NOTIFICATION_OF_CHARGEBACK',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'mc',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Payment.TxId=300000000524659113 dispute (automatically defended)',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostNOTIFICATIONOFFRAUDNotificationOfFraudExample = {
  summary: 'NOTIFICATION_OF_FRAUD example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            nofReasonCode: '6',
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            modificationMerchantReferences: 'shopperReferenceTest',
            nofSchemeCode: 'visa',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'NOTIFICATION_OF_FRAUD',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Fraudulent Use of Account Number',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostOFFERCLOSEDOfferClosedExample = {
  summary: 'OFFER_CLOSED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            paymentMethodVariant: 'ideal',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'OFFER_CLOSED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          paymentMethod: 'ideal',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostORDERCLOSEDOrderClosedExample = {
  summary: 'ORDER_CLOSED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            'order-1-pspReference': '861617275047284E',
            'order-1-paymentAmount': 'EUR 10.00',
            'order-1-success': 'true',
            'order-1-paymentMethod': 'ideal',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'ORDER_CLOSED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'false',
        },
      },
    ],
  },
} as const

export const PostORDEROPENEDOrderOpenedExample = {
  summary: 'ORDER_OPENED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'ORDER_OPENED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostPAIDOUTREVERSEDPaidoutReversedExample = {
  summary: 'PAIDOUT_REVERSED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'PAIDOUT_REVERSED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostPAYOUTDECLINEPayoutDeclineExample = {
  summary: 'PAYOUT_DECLINE example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            paymentMethodVariant: 'bankTransfer_IBAN',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'PAYOUT_DECLINE',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'bankTransfer_IBAN',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostPAYOUTEXPIREPayoutExpireExample = {
  summary: 'PAYOUT_EXPIRE example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'PAYOUT_EXPIRE',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'bankTransfer_IBAN',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostPAYOUTTHIRDPARTYPayoutThirdpartyExample = {
  summary: 'PAYOUT_THIRDPARTY example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            expiryDate: '03/2030',
            paymentMethodVariant: 'visa',
            cardSummary: '1111',
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'PAYOUT_THIRDPARTY',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Approved',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostPOSTPONEDREFUNDPostponedRefundExample = {
  summary: 'POSTPONED_REFUND example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: { hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...' },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'POSTPONED_REFUND',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'directdebit_NL',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostPREARBITRATIONLOSTPrearbitrationLostExample = {
  summary: 'PREARBITRATION_LOST example',
  value: {
    live: 'true',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            'metadata.type': 'web_pay',
            'metadata.link_id': '111111',
            arn: 'ACQUIRER_REFERENCE_NUMBER',
            'metadata.company': 'abc',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'PREARBITRATION_LOST',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Other Fraud-Card Absent Environment',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostPREARBITRATIONWONPrearbitrationWonExample = {
  summary: 'PREARBITRATION_WON example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'PREARBITRATION_WON',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          paymentMethod: 'bankTransfer_IBAN',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostRECURRINGCONTRACTRecurringContractExample = {
  summary: 'RECURRING_CONTRACT example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            'recurring.shopperReference': 'YOUR_SHOPPER_REFERENCE',
            'recurring.recurringDetailReference': 'M5N7TQ4TG5PFWR50',
            hmacSignature: 'YOUR_HMAC_SIGNATURE',
            shopperReference: 'YOUR_SHOPPER_REFERENCE',
            checkoutSessionId: '******************',
          },
          amount: { currency: 'USD', value: 0 },
          eventCode: 'RECURRING_CONTRACT',
          eventDate: '2023-06-20T16:09:48+02:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_PAYMENT_REFERENCE',
          originalReference: 'INITIAL_PAYMENT_PSP_REFERENCE',
          originalPsp: 'PSP_REFERENCE',
          paymentMethod: 'ideal',
          pspReference: 'M5N7TQ4TG5PFWR50',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostREFUNDRefundExample = {
  summary: 'REFUND example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'REFUND',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'visa',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: "Transaction hasn't been captured, refund not possible",
          success: 'false',
        },
      },
    ],
  },
} as const

export const PostREFUNDEDREVERSEDRefundedReversedExample = {
  summary: 'REFUNDED_REVERSED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'REFUNDED_REVERSED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'mc',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'test_AUTHORISATION_1',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostREFUNDFAILEDRefundFailedExample = {
  summary: 'REFUND_FAILED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            paymentMethodVariant: 'blik',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'REFUND_FAILED',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'blik',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'Refund Failed',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostREFUNDNOTCLEAREDRefundNotClearedExample = {
  summary: 'REFUND_NOT_CLEARED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            settlementReference: 'OBK5EUCZL6BDL3RW',
            expectedValueDate: '2026-08-20',
          },
          amount: { currency: 'USD', value: 10000 },
          eventCode: 'REFUND_NOT_CLEARED',
          eventDate: '2026-07-20T21:40:59+02:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: 'ZTRB7QZPHD4Z8F75',
          paymentMethod: 'visa',
          pspReference: 'VND3Q7F9F3PNXT75',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostREFUNDWITHDATARefundWithDataExample = {
  summary: 'REFUND_WITH_DATA example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'REFUND_WITH_DATA',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MODIFICATION_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'mc',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostREPORTAVAILABLEReportAvailableExample = {
  summary: 'REPORT_AVAILABLE example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: { hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...' },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'REPORT_AVAILABLE',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: '',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: 'URL_TO_DOWNLOAD_REPORT',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostREQUESTFORINFORMATIONRequestForInformationExample = {
  summary: 'REQUEST_FOR_INFORMATION example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            hmacSignature: 'b0ea55c2fe60d4d1d605e9c385e0e7...',
            modificationMerchantReferences: '9123140123220028',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'REQUEST_FOR_INFORMATION',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'mc',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostSECONDCHARGEBACKSecondChargebackExample = {
  summary: 'SECOND_CHARGEBACK example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            chargebackReasonCode: '502',
            modificationMerchantReferences: 'shopperReferenceTest',
            chargebackSchemeCode: 'jcb',
          },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'SECOND_CHARGEBACK',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          paymentMethod: 'jcb',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '502:Cardmember Dispute',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostSETTLEDREVERSEDSettledReversedExample = {
  summary: 'SETTLED_REVERSED example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: {
            settlementReference: 'OBK5EUCZL6BDL3RW',
            expectedValueDate: '2026-08-20',
          },
          amount: { currency: 'USD', value: 10000 },
          eventCode: 'SETTLED_REVERSED',
          eventDate: '2026-07-20T21:40:59+02:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: 'ZTRB7QZPHD4Z8F75',
          paymentMethod: 'visa',
          pspReference: 'VND3Q7F9F3PNXT75',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostTECHNICALCANCELTechnicalCancelExample = {
  summary: 'TECHNICAL_CANCEL example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: { paymentMethodVariant: 'visa' },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'TECHNICAL_CANCEL',
          eventDate: '2018-07-18T22:35:14+02:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_ORIGINAL_REFERENCE',
          originalReference: '8313547924770610',
          paymentMethod: 'visa',
          pspReference: '8515208516304269',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const

export const PostVOIDPENDINGREFUNDVoidPendingRefundExample = {
  summary: 'VOID_PENDING_REFUND example',
  value: {
    live: 'false',
    notificationItems: [
      {
        NotificationRequestItem: {
          additionalData: { paymentMethodVariant: 'mc' },
          amount: { currency: 'EUR', value: 1000 },
          eventCode: 'VOID_PENDING_REFUND',
          eventDate: '2021-01-01T01:00:00+01:00',
          merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
          merchantReference: 'YOUR_MERCHANT_REFERENCE',
          originalReference: '9913140798220028',
          paymentMethod: 'mc',
          pspReference: 'QFQTPCQ8HXSKGK82',
          reason: '',
          success: 'true',
        },
      },
    ],
  },
} as const
