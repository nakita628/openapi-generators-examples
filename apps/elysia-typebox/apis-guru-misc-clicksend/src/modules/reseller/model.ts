import { t, type UnwrapSchema } from 'elysia'

export const ResellerModel = {
  UpdateResellerSettingBody: t.Object(
    {
      allow_public_signups: t.Number({ description: 'Allow public signups.' }),
      colour_navigation: t.String({ description: 'Colour navigation.' }),
      company_name: t.String({ description: 'Company name.' }),
      default_margin: t.Number({ description: 'Default margin.' }),
      default_margin_numbers: t.Number({ description: 'Default margin numbers.' }),
      logo_url_dark: t.String({ description: 'Logo URL (dark)' }),
      logo_url_light: t.String({ description: 'Logo URL (light)' }),
      subdomain: t.String({ description: 'Subdomain.' }),
      trial_balance: t.Number({ description: 'Trial balance.' }),
    },
    {
      example: {
        allow_public_signups: 1,
        colour_navigation: '#9999FF',
        company_name: 'MyCompany',
        default_margin: 100,
        default_margin_numbers: 150,
        logo_url_dark: 'http://yourdomain.com/dark',
        logo_url_light: 'http://yourdomain.com/light',
        subdomain: 'subdomain',
        trial_balance: 50,
      },
    },
  ),
  CreateResellerAccountBody: t.Object(
    {
      account_name: t.String({ description: 'Your delivery to value.' }),
      country: t.String({ description: 'Client country.' }),
      password: t.String({ description: 'Your password.' }),
      user_email: t.String({ description: 'Your email.' }),
      user_first_name: t.String({ description: 'Your first name.' }),
      user_last_name: t.String({ description: 'Your last name.' }),
      user_phone: t.String({ description: 'Your phone number in E.164 format.' }),
      username: t.String({ description: 'Your username.' }),
    },
    {
      example: {
        account_name: 'The Awesome Company',
        country: 'US',
        password: 'pass',
        user_email: 'johndoe2@awesome.com',
        user_first_name: 'John',
        user_last_name: 'Doe',
        user_phone: '518-481-1002',
        username: 'johndoe2',
      },
    },
  ),
  CreateResellerAccountPublicBody: t.Object(
    {
      account_name: t.String({ description: 'Your delivery to value.' }),
      country: t.String({ description: 'Client country.' }),
      password: t.String({ description: 'Your password.' }),
      reseller_user_id: t.Number({ description: 'Reseller User ID.' }),
      user_email: t.String({ description: 'Your email.' }),
      user_first_name: t.String({ description: 'Your first name.' }),
      user_last_name: t.String({ description: 'Your last name.' }),
      user_phone: t.String({ description: 'Your phone number in E.164 format.' }),
      username: t.String({ description: 'Your username.' }),
    },
    {
      example: {
        account_name: 'The Awesome Company',
        country: 'AU',
        password: 'pass',
        reseller_user_id: 1,
        user_email: 'johnis@awesome.com',
        user_first_name: 'John',
        user_last_name: 'Awesome',
        user_phone: '+61261063270',
        username: 'john_awesome',
      },
    },
  ),
  GetResellerAccountParams: t.Object({ client_user_id: t.Number() }),
  UpdateResellerAccountParams: t.Object({ client_user_id: t.Number() }),
  UpdateResellerAccountBody: t.Object(
    {
      account_name: t.String({ description: 'Your delivery to value.' }),
      country: t.String({ description: 'Client country.' }),
      password: t.String({ description: 'Your password.' }),
      user_email: t.String({ description: 'Your email.' }),
      user_first_name: t.String({ description: 'Your first name.' }),
      user_last_name: t.String({ description: 'Your last name.' }),
      user_phone: t.String({ description: 'Your phone number in E.164 format.' }),
      username: t.String({ description: 'Your username.' }),
    },
    {
      example: {
        account_name: 'The Awesome Company',
        country: 'US',
        password: 'pass',
        user_email: 'johndoe2@awesome.com',
        user_first_name: 'John',
        user_last_name: 'Doe',
        user_phone: '518-481-1002',
        username: 'johndoe2',
      },
    },
  ),
  TransferCreditBody: t.Object(
    {
      balance: t.Number({ description: 'Your amount.' }),
      client_user_id: t.String({ description: 'Your client user id.' }),
      currency: t.String({ description: 'Your currency.' }),
    },
    { example: { balance: 12, client_user_id: 60, currency: 'USD' } },
  ),
  ResellerBySubdomainParams: t.Object({ subdomain: t.String() }),
} as const

export type ResellerModel = {
  [k in keyof typeof ResellerModel]: UnwrapSchema<(typeof ResellerModel)[k]>
}
