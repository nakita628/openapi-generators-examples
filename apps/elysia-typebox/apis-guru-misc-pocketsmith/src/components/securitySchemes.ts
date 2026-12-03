export const DeveloperKeySecurityScheme = {
  description:
    'If you want to build a tool just for yourself, be it a desktop widget to display your balances or a tool to import transactions from a bank without a bank feed, you can use our developer keys feature. You can issue yourself a key which will give you persistent API access to just your account. You should rotate your keys regularly.',
  in: 'header',
  name: 'X-Developer-Key',
  type: 'apiKey',
} as const

export const Oauth2SecurityScheme = {
  description:
    "If you want to a create an app for PocketSmith that other PocketSmith users can use, you'll be using OAuth 2. To register an app with PocketSmith, please email us on api@pocketsmith.com. Let us know a bit about yourself and what you plan on building. When approved, you will be provided with your client_id and client_secret to start using OAuth. Then, check out our guide for integrating OAuth to get started.",
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://my.pocketsmith.com/oauth/authorize',
      scopes: {
        'accounts.read': 'Access to list and view transaction accounts',
        'accounts.write': 'Access to update and delete transaction accounts',
        'attachments.read': 'Access to view attachments',
        'attachments.write': 'Ability to create, update and delete attachments',
        'categories.read': 'Access to view categories',
        'categories.write': 'Ability to edit and delete categories',
        'events.read': 'Access to view events',
        'events.write': 'Ability to create, update and delete events',
        'transactions.read': 'Access to list and view accounts and transactions',
        'transactions.write': 'Access to create, update and delete transactions',
        'user.read': "Access the user's details and preferences",
        'user.write': "Access to change the user's details and preferences",
      },
      tokenUrl: 'https://api.pocketsmith.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
} as const
