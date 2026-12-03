export const OAuth2SecuritySecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://account.box.com/api/oauth2/authorize',
      scopes: {
        manage_app_users: 'Provision and manage app users',
        manage_data_retention: 'Manage data retention polices',
        manage_enterprise_properties: 'Manage enterprise properties',
        manage_groups: "Manage an enterprise's groups",
        manage_legal_hold: 'Manage Legal Holds',
        manage_managed_users: 'Provision and manage managed users',
        manage_webhook: 'Create webhooks programmatically through the API',
        root_readonly: 'Read all files and folders stored in Box',
        root_readwrite: 'Read and write all files and folders stored in Box',
      },
      tokenUrl: 'https://api.box.com/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
