import { Elysia, t } from 'elysia'
import { ClerkErrorSchema, ClerkErrorsSchema } from '../../components/schemas'
import { BetaFeaturesModel } from './model'

export const betaFeatures = new Elysia()
  .model({ ClerkError: ClerkErrorSchema, ClerkErrors: ClerkErrorsSchema })
  .patch('/beta_features/instance_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: BetaFeaturesModel.UpdateInstanceAuthConfigBody,
    response: {
      200: BetaFeaturesModel.UpdateInstanceAuthConfigResponse200,
      402: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Beta Features'],
      summary: 'Update instance settings',
      description: 'Updates the settings of an instance',
      operationId: 'UpdateInstanceAuthConfig',
    },
  })
  .put('/beta_features/domain', ({ body }) => { throw new Error('Not implemented') }, {
    body: BetaFeaturesModel.UpdateProductionInstanceDomainBody,
    response: { 202: t.Void(), 400: 'ClerkErrors', 403: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Beta Features'],
      summary: 'Update production instance domain',
      description:
        "Change the domain of a production instance.\n\nChanging the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.\n\nWARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.\n\nReturns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      operationId: 'UpdateProductionInstanceDomain',
    },
  })
