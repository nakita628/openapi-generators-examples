export const PostSessionsCreateAuthSessionExample = {
  summary: 'Create a communication session',
  description:
    'Establish a communication session between the POS Mobile SDK and the Adyen payments platform',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    setupToken: 'SETUP_TOKEN',
    store: 'YOUR_STORE_ID',
  },
} as const

export const PostSessionsGeneric201Example = {
  summary: "Example response for request 'createAuthSession'",
  value: {
    id: 'APP_SESSION_ID',
    installationId: 'INSTALLATION_ID',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    store: 'YOUR_STORE_ID',
    sdkData: 'SDK_DATA_BLOB',
  },
} as const
