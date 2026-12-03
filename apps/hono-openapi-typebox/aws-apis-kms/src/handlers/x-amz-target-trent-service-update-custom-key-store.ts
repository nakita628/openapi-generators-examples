import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  KMSInternalExceptionSchema,
  CloudHsmClusterNotActiveExceptionSchema,
  CustomKeyStoreInvalidStateExceptionSchema,
  CustomKeyStoreNotFoundExceptionSchema,
  CloudHsmClusterInvalidConfigurationExceptionSchema,
  CustomKeyStoreNameInUseExceptionSchema,
  CloudHsmClusterNotFoundExceptionSchema,
  XksProxyUriInUseExceptionSchema,
  XksProxyUriEndpointInUseExceptionSchema,
  XksProxyUriUnreachableExceptionSchema,
  XksProxyIncorrectAuthenticationCredentialExceptionSchema,
  XksProxyVpcEndpointServiceInUseExceptionSchema,
  XksProxyVpcEndpointServiceNotFoundExceptionSchema,
  XksProxyVpcEndpointServiceInvalidConfigurationExceptionSchema,
  XksProxyInvalidResponseExceptionSchema,
  XksProxyInvalidConfigurationExceptionSchema,
  UpdateCustomKeyStoreResponseSchema,
  UpdateCustomKeyStoreRequestSchema,
  CloudHsmClusterNotRelatedExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetTrentServiceUpdateCustomKeyStoreHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.UpdateCustomKeyStore',
  describeRoute({
    operationId: 'UpdateCustomKeyStore',
    description:
      '<p>Changes the properties of a custom key store. You can use this operation to change the properties of an CloudHSM key store or an external key store.</p> <p>Use the required <code>CustomKeyStoreId</code> parameter to identify the custom key store. Use the remaining optional parameters to change its properties. This operation does not return any property values. To verify the updated property values, use the <a>DescribeCustomKeyStores</a> operation.</p> <p> This operation is part of the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/custom-key-store-overview.html">custom key stores</a> feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage.</p> <important> <p>When updating the properties of an external key store, verify that the updated settings connect your key store, via the external key store proxy, to the same external key manager as the previous settings, or to a backup or snapshot of the external key manager with the same cryptographic keys. If the updated connection settings fail, you can fix them and retry, although an extended delay might disrupt Amazon Web Services services. However, if KMS permanently loses its access to cryptographic keys, ciphertext encrypted under those keys is unrecoverable.</p> </important> <note> <p>For external key stores:</p> <p>Some external key managers provide a simpler method for updating an external key store. For details, see your external key manager documentation.</p> <p>When updating an external key store in the KMS console, you can upload a JSON-based proxy configuration file with the desired values. You cannot upload the proxy configuration file to the <code>UpdateCustomKeyStore</code> operation. However, you can use the file to help you determine the correct values for the <code>UpdateCustomKeyStore</code> parameters.</p> </note> <p>For an CloudHSM key store, you can use this operation to change the custom key store friendly name (<code>NewCustomKeyStoreName</code>), to tell KMS about a change to the <code>kmsuser</code> crypto user password (<code>KeyStorePassword</code>), or to associate the custom key store with a different, but related, CloudHSM cluster (<code>CloudHsmClusterId</code>). To update any property of an CloudHSM key store, the <code>ConnectionState</code> of the CloudHSM key store must be <code>DISCONNECTED</code>. </p> <p>For an external key store, you can use this operation to change the custom key store friendly name (<code>NewCustomKeyStoreName</code>), or to tell KMS about a change to the external key store proxy authentication credentials (<code>XksProxyAuthenticationCredential</code>), connection method (<code>XksProxyConnectivity</code>), external proxy endpoint (<code>XksProxyUriEndpoint</code>) and path (<code>XksProxyUriPath</code>). For external key stores with an <code>XksProxyConnectivity</code> of <code>VPC_ENDPOINT_SERVICE</code>, you can also update the Amazon VPC endpoint service name (<code>XksProxyVpcEndpointServiceName</code>). To update most properties of an external key store, the <code>ConnectionState</code> of the external key store must be <code>DISCONNECTED</code>. However, you can update the <code>CustomKeyStoreName</code>, <code>XksProxyAuthenticationCredential</code>, and <code>XksProxyUriPath</code> of an external key store when it is in the CONNECTED or DISCONNECTED state. </p> <p>If your update requires a <code>DISCONNECTED</code> state, before using <code>UpdateCustomKeyStore</code>, use the <a>DisconnectCustomKeyStore</a> operation to disconnect the custom key store. After the <code>UpdateCustomKeyStore</code> operation completes, use the <a>ConnectCustomKeyStore</a> to reconnect the custom key store. To find the <code>ConnectionState</code> of the custom key store, use the <a>DescribeCustomKeyStores</a> operation. </p> <p> </p> <p>Before updating the custom key store, verify that the new values allow KMS to connect the custom key store to its backing key store. For example, before you change the <code>XksProxyUriPath</code> value, verify that the external key store proxy is reachable at the new path.</p> <p>If the operation succeeds, it returns a JSON object with no properties.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a custom key store in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:UpdateCustomKeyStore</a> (IAM policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>ConnectCustomKeyStore</a> </p> </li> <li> <p> <a>CreateCustomKeyStore</a> </p> </li> <li> <p> <a>DeleteCustomKeyStore</a> </p> </li> <li> <p> <a>DescribeCustomKeyStores</a> </p> </li> <li> <p> <a>DisconnectCustomKeyStore</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateCustomKeyStoreResponseSchema)),
          },
        },
      },
      '480': {
        description: 'CustomKeyStoreNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CustomKeyStoreNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CustomKeyStoreNameInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CustomKeyStoreNameInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CloudHsmClusterNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmClusterNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CloudHsmClusterNotRelatedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmClusterNotRelatedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CustomKeyStoreInvalidStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CustomKeyStoreInvalidStateExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'KMSInternalException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSInternalExceptionSchema)) },
        },
      },
      '486': {
        description: 'CloudHsmClusterNotActiveException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmClusterNotActiveExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'CloudHsmClusterInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(CloudHsmClusterInvalidConfigurationExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'XksProxyUriInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(XksProxyUriInUseExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'XksProxyUriEndpointInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(XksProxyUriEndpointInUseExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'XksProxyUriUnreachableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(XksProxyUriUnreachableExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'XksProxyIncorrectAuthenticationCredentialException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(XksProxyIncorrectAuthenticationCredentialExceptionSchema),
            ),
          },
        },
      },
      '492': {
        description: 'XksProxyVpcEndpointServiceInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(XksProxyVpcEndpointServiceInUseExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'XksProxyVpcEndpointServiceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(XksProxyVpcEndpointServiceNotFoundExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'XksProxyVpcEndpointServiceInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(XksProxyVpcEndpointServiceInvalidConfigurationExceptionSchema),
            ),
          },
        },
      },
      '495': {
        description: 'XksProxyInvalidResponseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(XksProxyInvalidResponseExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'XksProxyInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(XksProxyInvalidConfigurationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('TrentService.UpdateCustomKeyStore'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateCustomKeyStoreRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
