export const CreateAuthSecurityScheme = {
  description:
    'Base64 encoded (merchantId + accountId + portalId + mode + reference + totalAmount + currency) signed with Portalkey in HmacSHA256',
  scheme: 'payone-hmac-sha256',
  type: 'http',
} as const

export const GetMultipleAuthSecurityScheme = {
  description:
    'Base64 encoded (merchantId + accountId + portalId + mode) signed with Portalkey in HmacSHA256',
  scheme: 'payone-hmac-sha256',
  type: 'http',
} as const

export const GetSingleAuthSecurityScheme = {
  description: 'Base64 encoded linkId signed with Portalkey in HmacSHA256',
  scheme: 'payone-hmac-sha256',
  type: 'http',
} as const
