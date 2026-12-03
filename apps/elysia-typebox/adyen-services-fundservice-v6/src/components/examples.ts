export const PostAccountHolderBalanceBasicExample = {
  summary: 'Review the account holder balance',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
} as const

export const PostAccountHolderTransactionListBasicExample = {
  summary: 'Retrieve transactions page by page',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    transactionListsPerAccount: [{ accountCode: '195752115', page: 1 }],
  },
} as const

export const PostAccountHolderTransactionListSpecificExample = {
  summary: 'Retrieve transactions with specific statuses.',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    transactionStatuses: ['PendingCredit', 'Credited', 'Debited'],
    transactionListsPerAccount: [{ accountCode: '2e64b396-1200-4474-b848-0cb06b52b3c7', page: 2 }],
  },
} as const

export const PostDebitAccountHolderDebitAccountHolderExample = {
  summary: 'Send a bank account direct debit',
  description: 'Example request to send a direct debit from a bank account',
  value: {
    accountHolderCode: 'ACCOUNT_HOLDER_CODE',
    description: 'YOUR_DESCRIPTION',
    bankAccountUUID: '000b81aa-ae7e-4492-aa7e-72b2129dce0c',
    amount: { value: 6200, currency: 'USD' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    splits: [
      {
        amount: { value: 6000 },
        type: 'MarketPlace',
        account: '8535516988037431',
        reference: 'YOUR_SPLIT_REFERENCE_1',
      },
      { amount: { value: 200 }, type: 'Commission', reference: 'YOUR_SPLIT_REFERENCE_2' },
    ],
  },
} as const

export const PostDebitAccountHolderDebitAccountHolder200Example = {
  summary: 'Direct debit request sent',
  description: 'Example response for requesting a direct debit from a bank account',
  value: { pspReference: '8816480354727275', submittedAsync: 'false' },
} as const

export const PostPayoutAccountHolderOneOffExample = {
  summary: 'One-off payout',
  value: {
    accountCode: '118731451',
    amount: { currency: 'EUR', value: 99792 },
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    description: '12345 – Test',
    bankAccountUUID: '000b81aa-ae7e-4492-aa7e-72b2129dce0c',
  },
} as const

export const PostRefundFundsTransferBasicExample = {
  summary: 'Refund the fund transfer',
  value: {
    originalReference: 'PSP_REFERENCE_OF_TRANSFER_TO_REFUND',
    amount: { currency: 'EUR', value: 1000 },
    merchantReference: 'YOUR_REFERENCE_ID',
  },
} as const

export const PostRefundNotPaidOutTransfersBasicExample = {
  summary: 'Refund last transactions',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', accountCode: '189184578' },
} as const

export const PostSetupBeneficiaryBasicExample = {
  summary: 'Set up a beneficiary',
  value: {
    destinationAccountCode: '128952522',
    merchantReference: 'YOUR_REFERENCE_ID',
    sourceAccountCode: '134498192',
  },
} as const

export const PostTransferFundsBasicExample = {
  summary: 'Transfer funds from one account to another',
  value: {
    sourceAccountCode: '100000000',
    destinationAccountCode: '190324759',
    amount: { currency: 'EUR', value: 2000 },
    transferCode: 'TransferCode_1',
  },
} as const
