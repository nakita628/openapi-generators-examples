import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  KMSInternalExceptionSchema,
  CloudHsmClusterNotActiveExceptionSchema,
  CloudHsmClusterInvalidConfigurationExceptionSchema,
  LimitExceededExceptionSchema,
  CreateCustomKeyStoreResponseSchema,
  CreateCustomKeyStoreRequestSchema,
  CloudHsmClusterInUseExceptionSchema,
  CustomKeyStoreNameInUseExceptionSchema,
  CloudHsmClusterNotFoundExceptionSchema,
  IncorrectTrustAnchorExceptionSchema,
  XksProxyUriInUseExceptionSchema,
  XksProxyUriEndpointInUseExceptionSchema,
  XksProxyUriUnreachableExceptionSchema,
  XksProxyIncorrectAuthenticationCredentialExceptionSchema,
  XksProxyVpcEndpointServiceInUseExceptionSchema,
  XksProxyVpcEndpointServiceNotFoundExceptionSchema,
  XksProxyVpcEndpointServiceInvalidConfigurationExceptionSchema,
  XksProxyInvalidResponseExceptionSchema,
  XksProxyInvalidConfigurationExceptionSchema,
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

export const xAmzTargetTrentServiceCreateCustomKeyStoreHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.CreateCustomKeyStore',
  describeRoute({
    operationId: 'CreateCustomKeyStore',
    description:
      '<p>Creates a <a href="https://docs.aws.amazon.com/kms/latest/developerguide/custom-key-store-overview.html">custom key store</a> backed by a key store that you own and manage. When you use a KMS key in a custom key store for a cryptographic operation, the cryptographic operation is actually performed in your key store using your keys. KMS supports <a href="https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html">CloudHSM key stores</a> backed by an <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/clusters.html">CloudHSM cluster</a> and <a href="https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html">external key stores</a> backed by an external key store proxy and external key manager outside of Amazon Web Services.</p> <p> This operation is part of the <a href="https://docs.aws.amazon.com/kms/latest/developerguide/custom-key-store-overview.html">custom key stores</a> feature in KMS, which combines the convenience and extensive integration of KMS with the isolation and control of a key store that you own and manage.</p> <p>Before you create the custom key store, the required elements must be in place and operational. We recommend that you use the test tools that KMS provides to verify the configuration your external key store proxy. For details about the required elements and verification tests, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keystore.html#before-keystore">Assemble the prerequisites (for CloudHSM key stores)</a> or <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-xks-keystore.html#xks-requirements">Assemble the prerequisites (for external key stores)</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>To create a custom key store, use the following parameters.</p> <ul> <li> <p>To create an CloudHSM key store, specify the <code>CustomKeyStoreName</code>, <code>CloudHsmClusterId</code>, <code>KeyStorePassword</code>, and <code>TrustAnchorCertificate</code>. The <code>CustomKeyStoreType</code> parameter is optional for CloudHSM key stores. If you include it, set it to the default value, <code>AWS_CLOUDHSM</code>. For help with failures, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/fix-keystore.html">Troubleshooting an CloudHSM key store</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> <li> <p>To create an external key store, specify the <code>CustomKeyStoreName</code> and a <code>CustomKeyStoreType</code> of <code>EXTERNAL_KEY_STORE</code>. Also, specify values for <code>XksProxyConnectivity</code>, <code>XksProxyAuthenticationCredential</code>, <code>XksProxyUriEndpoint</code>, and <code>XksProxyUriPath</code>. If your <code>XksProxyConnectivity</code> value is <code>VPC_ENDPOINT_SERVICE</code>, specify the <code>XksProxyVpcEndpointServiceName</code> parameter. For help with failures, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/xks-troubleshooting.html">Troubleshooting an external key store</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <note> <p>For external key stores:</p> <p>Some external key managers provide a simpler method for creating an external key store. For details, see your external key manager documentation.</p> <p>When creating an external key store in the KMS console, you can upload a JSON-based proxy configuration file with the desired values. You cannot use a proxy configuration with the <code>CreateCustomKeyStore</code> operation. However, you can use the values in the file to help you determine the correct values for the <code>CreateCustomKeyStore</code> parameters.</p> </note> <p>When the operation completes successfully, it returns the ID of the new custom key store. Before you can use your new custom key store, you need to use the <a>ConnectCustomKeyStore</a> operation to connect a new CloudHSM key store to its CloudHSM cluster, or to connect a new external key store to the external key store proxy for your external key manager. Even if you are not going to use your custom key store immediately, you might want to connect it to verify that all settings are correct and then disconnect it until you are ready to use it.</p> <p>For help with failures, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/fix-keystore.html">Troubleshooting a custom key store</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a custom key store in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:CreateCustomKeyStore</a> (IAM policy).</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>ConnectCustomKeyStore</a> </p> </li> <li> <p> <a>DeleteCustomKeyStore</a> </p> </li> <li> <p> <a>DescribeCustomKeyStores</a> </p> </li> <li> <p> <a>DisconnectCustomKeyStore</a> </p> </li> <li> <p> <a>UpdateCustomKeyStore</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateCustomKeyStoreResponseSchema)),
          },
        },
      },
      '480': {
        description: 'CloudHsmClusterInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmClusterInUseExceptionSchema)),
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
        description: 'KMSInternalException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSInternalExceptionSchema)) },
        },
      },
      '484': {
        description: 'CloudHsmClusterNotActiveException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmClusterNotActiveExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IncorrectTrustAnchorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncorrectTrustAnchorExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'CloudHsmClusterInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(CloudHsmClusterInvalidConfigurationExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('TrentService.CreateCustomKeyStore'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateCustomKeyStoreRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
