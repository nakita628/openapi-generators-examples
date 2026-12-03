import { Elysia, t } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  OAuthApplicationSchema,
  OAuthApplicationClientIDMetadataDocumentDetailsSchema,
  OAuthApplicationWithSecretSchema,
  OAuthApplicationsSchema,
} from '../../components/schemas'
import { OauthApplicationsModel } from './model'

export const oauthApplications = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    OAuthApplication: OAuthApplicationSchema,
    OAuthApplicationClientIDMetadataDocumentDetails:
      OAuthApplicationClientIDMetadataDocumentDetailsSchema,
    OAuthApplicationWithSecret: OAuthApplicationWithSecretSchema,
    OAuthApplications: OAuthApplicationsSchema,
  })
  .get('/oauth_applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthApplicationsModel.ListOAuthApplicationsQuery,
    response: {
      200: 'OAuthApplications',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Get a list of OAuth applications for an instance',
      description:
        'This request returns the list of OAuth applications for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe OAuth applications are ordered by descending creation date.\nMost recent OAuth applications will be returned first.',
      operationId: 'ListOAuthApplications',
    },
  })
  .post('/oauth_applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthApplicationsModel.CreateOAuthApplicationBody,
    response: {
      200: 'OAuthApplicationWithSecret',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Create an OAuth application',
      description:
        'Creates a new OAuth application with the given name and callback URL for an instance.\nThe callback URL must be a valid URL.\nAll URL schemes are allowed such as `http://`, `https://`, `myapp://`, etc...\n\nTo pre-register a client identified by a Client ID Metadata Document (CIMD), set\n`client_id_metadata_document_url` instead. This requires the new OAuth provider. Only `name` and `scopes` may\nchange it: the metadata document defines the redirect URIs, and Clerk makes the client public with the consent\nscreen and PKCE, without device authorization or token exchange. A request that asks for anything else, such as\nredirect URIs or `consent_screen_enabled: false`, is rejected. When the instance\nalready has an implicitly provisioned client for the URL, that client becomes pre-registered and keeps its\nstored metadata, and its existing scopes unless `scopes` is non-empty. For a new client, the metadata document is fetched before the response is returned. If the\nfetch fails, the client is still registered and `client_id_metadata_document_details.metadata_status` is\n`error`. CIMD clients are public and never have a client secret.',
      operationId: 'CreateOAuthApplication',
    },
  })
  .get('/oauth_applications/:oauth_application_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthApplicationsModel.GetOAuthApplicationParams,
    response: { 200: 'OAuthApplication', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Retrieve an OAuth application by ID',
      description: 'Fetches the OAuth application whose ID matches the provided `id` in the path.',
      operationId: 'GetOAuthApplication',
    },
  })
  .delete('/oauth_applications/:oauth_application_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthApplicationsModel.DeleteOAuthApplicationParams,
    response: { 200: 'DeletedObject', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Delete an OAuth application',
      description:
        "Deletes the given OAuth application.\nThis is not reversible.\n\nDeleting a client identified by a Client ID Metadata Document removes it from the instance's pre-registered\nclients and revokes its tokens. Unless the instance only allows pre-registered clients, the client's next\nOAuth flow provisions it again as an implicitly allowed client.",
      operationId: 'DeleteOAuthApplication',
    },
  })
  .patch('/oauth_applications/:oauth_application_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OauthApplicationsModel.UpdateOAuthApplicationParams,
    body: OauthApplicationsModel.UpdateOAuthApplicationBody,
    response: {
      200: 'OAuthApplication',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Update an OAuth application',
      description:
        "Updates an existing OAuth application.\n\nFor a client identified by a Client ID Metadata Document (`client_id_metadata_document` is true), only\n`name` and `scopes` can be updated. Its metadata document and Clerk define the other values, and a request\nthat would change one of them is rejected. An empty `scopes`\nvalue resets the client to the instance's default scopes.",
      operationId: 'UpdateOAuthApplication',
    },
  })
  .put('/oauth_applications/:oauth_application_id/logo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OauthApplicationsModel.UploadOAuthApplicationLogoParams,
    body: OauthApplicationsModel.UploadOAuthApplicationLogoBody,
    response: {
      200: 'OAuthApplication',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      413: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Upload a logo for the OAuth application',
      description:
        "Set or replace an OAuth application's logo by uploading an image file.\nThis endpoint uses the `multipart/form-data` request content type and accepts a file of image type.\nThe file size cannot exceed 10MB.\nOnly the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.\nClients identified by a Client ID Metadata Document don't support custom logos. Their `client_image_url` is\nthe logo Clerk imports from the metadata document's `logo_uri`.",
      operationId: 'UploadOAuthApplicationLogo',
    },
  })
  .post('/oauth_applications/:oauth_application_id/rotate_secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: OauthApplicationsModel.RotateOAuthApplicationSecretParams,
    response: {
      200: 'OAuthApplicationWithSecret',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Rotate the client secret of the given OAuth application',
      description:
        "Rotates the OAuth application's client secret.\nWhen the client secret is rotated, make sure to update it in authorized OAuth clients.\nClients identified by a Client ID Metadata Document are public and have no client secret to rotate.",
      operationId: 'RotateOAuthApplicationSecret',
    },
  })
  .post('/oauth_applications/:oauth_application_id/revoke_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OauthApplicationsModel.RevokeOAuthApplicationTokenParams,
    body: OauthApplicationsModel.RevokeOAuthApplicationTokenBody,
    response: {
      204: t.Void(),
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['OAuth Applications'],
      summary: 'Revoke an OAuth application token',
      description:
        'Revoke both OAuth access token and refresh token for the associated grant for the given OAuth application.\nThe request may specify either token.\nJWT access tokens cannot be revoked.',
      operationId: 'RevokeOAuthApplicationToken',
    },
  })
  .post('/oauth_applications/access_tokens/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthApplicationsModel.verifyOAuthAccessTokenBody,
    response: {
      200: OauthApplicationsModel.verifyOAuthAccessTokenResponse200,
      400: OauthApplicationsModel.verifyOAuthAccessTokenResponse400,
      404: OauthApplicationsModel.verifyOAuthAccessTokenResponse404,
    },
    detail: {
      tags: ['OAuth Access Tokens'],
      summary: 'Verify an OAuth Access Token',
      operationId: 'verifyOAuthAccessToken',
    },
  })
