import { t } from 'elysia'

export const AccountBodyRequestBodySchema = t.Object({
  accountOnboarding: t.Optional(t.Boolean({ example: true })),
  allowedIpRanges: t.Optional(
    t.Object({
      ipEnd: t.Optional(t.String({ format: 'ipv4', example: '255.255.255.255' })),
      ipStart: t.Optional(t.String({ format: 'ipv4', example: '127.0.0.1' })),
    }),
  ),
  brandingSettings: t.Optional(
    t.Object(
      {
        companyName: t.Optional(t.String({ example: null })),
        customEmail: t.Optional(t.String({ format: 'email', example: 'custom@example.com' })),
        logo: t.Optional(t.String({ example: 'examplelogo.png' })),
        logoExt: t.Optional(t.String({ example: 'png' })),
        theme: t.Optional(t.String({ example: 'default' })),
      },
      { title: 'BrandingSettings' },
    ),
  ),
  complexPasswords: t.Optional(t.Boolean({ example: false })),
  customSignature: t.Optional(t.String({ example: null })),
  emailContent: t.Optional(
    t.String({
      example:
        "Great news, your new account is ready! For your records, we've listed information you'll use to log in below: FTP Server: [[ftpserver]] Username (Web and FTP access): [[username]] [[setpassword]]",
    }),
  ),
  emailSubject: t.Optional(t.String({ example: 'ExaVault File Sharing Account' })),
  externalDomain: t.Optional(t.Array(t.Unknown())),
  quotaNoticeThreshold: t.Optional(t.Integer({ maximum: 9007199254740991, example: 90 })),
  secureOnly: t.Optional(t.Boolean({ example: false })),
  showReferralLinks: t.Optional(t.Boolean({ example: false })),
})
