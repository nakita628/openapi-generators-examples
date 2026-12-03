import { Elysia, t } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { SendersModel } from './model'

export const senders = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .get('/senders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SendersModel.getSendersQuery,
    response: { 200: SendersModel.getSendersResponse200, 400: SendersModel.getSendersResponse400 },
    detail: {
      tags: ['Senders'],
      summary: 'Get email senders',
      description:
        'Retrieves a list of all email senders from your Brevo account with optional filtering.\n\n**Use this to:**\n- Get all available senders for email campaign setup\n- Find sender details including ID, name, and email address\n- Filter senders by IP address for dedicated IP users\n- Filter senders by domain for domain-specific configurations\n- Monitor sender configuration and status\n\n**Key information returned:**\n- Sender details (ID, name, email address)\n- Sender status and verification information\n- Associated IP addresses and domains (for dedicated IP accounts)\n- Sender configuration settings\n\n**Important considerations:**\n- Standard accounts show empty IP arrays, dedicated IP accounts show IP assignments\n- Filtering by IP only available for accounts with dedicated IPs\n- Domain filtering helps organize senders by business units or brands\n- Sender status indicates if sender is active and ready for campaign use\n- Email verification required before sender can be used in campaigns\n',
      operationId: 'getSenders',
    },
  })
  .post('/senders', ({ body }) => { throw new Error('Not implemented') }, {
    body: SendersModel.createSenderBody,
    response: {
      201: SendersModel.createSenderResponse201,
      400: SendersModel.createSenderResponse400,
    },
    detail: {
      tags: ['Senders'],
      summary: 'Create email sender',
      description:
        'Creates a new email sender in your Brevo account.\n\n**Use this to:**\n- Add new senders for email campaigns\n- Configure sender identity (name and email)\n- Associate dedicated IPs with the sender (for dedicated IP accounts)\n- Set up domain-based sender configurations\n\n**Key information returned:**\n- Created sender ID\n- DKIM and SPF configuration status\n- Success confirmation\n\n**Important considerations:**\n- Verification email sent to specified sender address\n- DKIM and SPF configuration affects deliverability\n- Dedicated IP accounts require IP association during creation\n- IP weights must sum to 100 when specified\n- Sender must be verified before use in campaigns\n',
      operationId: 'createSender',
    },
  })
  .get('/senders/domains', () => { throw new Error('Not implemented') }, {
    response: { 200: SendersModel.getDomainsResponse200, 400: SendersModel.getDomainsResponse400 },
    detail: {
      tags: ['Domains'],
      summary: 'Get the list of all sender domains',
      description:
        'Retrieves all domains associated with the account.\n\nUse this to:\n- List all domains\n- Verify domain existence\n- Check domain authentication and verification status\n- Monitor domain configuration and provider information\n- Review domain creation history and ownership\n\nKey information returned:\n- Domain details (ID, name, authentication status)\n- Verification and authentication states\n- Associated IP addresses and DNS providers\n- Creator information and creation timestamps\n- Pagination information for large domain lists',
      operationId: 'getDomains',
    },
  })
  .post('/senders/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: SendersModel.createDomainBody,
    response: {
      200: SendersModel.createDomainResponse200,
      400: SendersModel.createDomainResponse400,
    },
    detail: {
      tags: ['Domains'],
      summary: 'Create a new sender domain',
      description:
        'Creates a new domain in Brevo.\n\nUse this to:\n- Add new domains for sending emails\n- Set up domain authentication for better deliverability\n- Configure DNS records for email authentication\n- Establish domain-based sender identities\n\nKey information returned:\n- Created domain ID and configuration\n- Required DNS records for authentication\n- Domain provider detection results\n- Setup instructions and next steps',
      operationId: 'createDomain',
    },
  })
  .get('/senders/domains/:domainName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SendersModel.getDomainConfigurationParams,
    response: {
      200: SendersModel.getDomainConfigurationResponse200,
      400: SendersModel.getDomainConfigurationResponse400,
      404: SendersModel.getDomainConfigurationResponse404,
    },
    detail: {
      tags: ['Domains'],
      summary: 'Get a sender domain configuration',
      description:
        'Retrieves configuration of a specific domain, to know if the domain is valid or not.\n\nUse this to:\n- Check domain configuration\n- Validate a domain configuration\n- Monitor DNS record status\n- Troubleshoot authentication issues\n\nKey information returned:\n- Domain verification and authentication status\n- DNS records configuration and validation status\n- Detailed authentication requirements',
      operationId: 'getDomainConfiguration',
    },
  })
  .delete('/senders/domains/:domainName', ({ params }) => { throw new Error('Not implemented') }, {
    params: SendersModel.deleteDomainParams,
    response: {
      200: t.Void(),
      400: SendersModel.deleteDomainResponse400,
      404: SendersModel.deleteDomainResponse404,
    },
    detail: {
      tags: ['Domains'],
      summary: 'Delete a sender domain',
      description:
        'Deletes a domain from Brevo.\n\nUse this to:\n- Remove existing domains\n- Clean up unused domain configurations\n- Remove test domains\n\nKey information returned:\n- Success confirmation message',
      operationId: 'deleteDomain',
    },
  })
  .put('/senders/domains/:domainName/authenticate', ({ params }) => { throw new Error('Not implemented') }, {
    params: SendersModel.authenticateDomainParams,
    response: {
      200: SendersModel.authenticateDomainResponse200,
      400: SendersModel.authenticateDomainResponse400,
      404: SendersModel.authenticateDomainResponse404,
    },
    detail: {
      tags: ['Domains'],
      summary: 'Authenticate a sender domain',
      description:
        'Authenticates a specific domain.\n\nUse this to:\n- Authenticate a domain\n- Verify DNS record configuration\n- Complete domain setup for sending\n- Enable domain for email authentication\n\nKey information returned:\n- Authentication success confirmation\n- Domain readiness status for email sending',
      operationId: 'authenticateDomain',
    },
  })
  .get('/senders/ips', () => { throw new Error('Not implemented') }, {
    response: { 200: SendersModel.getIpsResponse200, 400: SendersModel.getIpsResponse400 },
    detail: {
      tags: ['Senders'],
      summary: 'Get all the dedicated IPs for your account',
      description:
        'Retrieves all dedicated IPs associated with your Brevo account.\n\nUse this to:\n- List all your dedicated IPs\n- Check the status of your dedicated IPs (active/inactive)\n- Find IP addresses and associated domains for configuration purposes\n- Monitor your IP reputation and deliverability\n- Verify available IPs for sender configuration\n\nKey information returned:\n- IP ID and address\n- Associated domain\n- Active status\n- IP configuration details',
      operationId: 'getIps',
    },
  })
  .put('/senders/:senderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SendersModel.updateSenderParams,
    body: SendersModel.updateSenderBody,
    response: { 204: t.Void(), 400: SendersModel.updateSenderResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Senders'],
      summary: 'Update a sender',
      description:
        "Updates an existing email sender's configuration.\n\nUse this to:\n- Modify sender display name or email address\n- Update dedicated IP associations\n- Change sender configuration settings\n- Correct sender information\n\nKey information returned:\n- Success confirmation\n- Updated sender details",
      operationId: 'updateSender',
    },
  })
  .delete('/senders/:senderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SendersModel.deleteSenderParams,
    response: { 204: t.Void(), 400: SendersModel.deleteSenderResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Senders'],
      summary: 'Delete a sender',
      description:
        'Deletes an email sender from your Brevo account.\n\nUse this to:\n- Remove senders that are no longer needed\n- Clean up sender configurations\n- Remove duplicate or test senders\n\nKey information returned:\n- Success confirmation message',
      operationId: 'deleteSender',
    },
  })
  .get('/senders/:senderId/ips', ({ params }) => { throw new Error('Not implemented') }, {
    params: SendersModel.getIpsFromSenderParams,
    response: {
      200: SendersModel.getIpsFromSenderResponse200,
      400: SendersModel.getIpsFromSenderResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Senders'],
      summary: 'Get all the dedicated IPs for a specific sender',
      description:
        'Retrieves the dedicated IPs associated with a specific sender.\n\nUse this to:\n- Check IP configuration for a sender\n- Verify dedicated IP associations\n- Get IP details for troubleshooting\n- Monitor sender IP configuration\n\nKey information returned:\n- List of associated dedicated IPs\n- IP addresses and domain configurations\n- IP status and settings',
      operationId: 'getIpsFromSender',
    },
  })
  .put('/senders/:senderId/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SendersModel.validateSenderByOTPParams,
    body: SendersModel.validateSenderByOTPBody,
    response: {
      204: t.Void(),
      400: SendersModel.validateSenderByOTPResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Senders'],
      summary: 'Validate a sender using OTP',
      description:
        'Validates a sender using the OTP (One-Time Password) received via email.\n\nUse this to:\n- Complete sender verification process\n- Activate a newly created sender\n- Verify ownership of the sender email address\n- Enable the sender for use in email campaigns\n\nKey information returned:\n- Success confirmation of sender verification\n- Sender activation status',
      operationId: 'validateSenderByOTP',
    },
  })
