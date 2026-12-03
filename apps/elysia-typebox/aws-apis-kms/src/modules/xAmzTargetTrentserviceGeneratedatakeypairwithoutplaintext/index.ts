import { Elysia } from 'elysia'
import {
  CiphertextTypeSchema,
  DataKeyPairSpecSchema,
  DependencyTimeoutExceptionSchema,
  DisabledExceptionSchema,
  DryRunOperationExceptionSchema,
  EncryptionContextTypeSchema,
  EncryptionContextValueSchema,
  GenerateDataKeyPairWithoutPlaintextRequestSchema,
  GenerateDataKeyPairWithoutPlaintextResponseSchema,
  GrantTokenListSchema,
  GrantTokenTypeSchema,
  InvalidGrantTokenExceptionSchema,
  InvalidKeyUsageExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  KeyUnavailableExceptionSchema,
  NotFoundExceptionSchema,
  NullableBooleanTypeSchema,
  PublicKeyTypeSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceGeneratedatakeypairwithoutplaintextModel } from './model'

export const xAmzTargetTrentserviceGeneratedatakeypairwithoutplaintext = new Elysia()
  .model({
    CiphertextType: CiphertextTypeSchema,
    DataKeyPairSpec: DataKeyPairSpecSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    DisabledException: DisabledExceptionSchema,
    DryRunOperationException: DryRunOperationExceptionSchema,
    EncryptionContextType: EncryptionContextTypeSchema,
    EncryptionContextValue: EncryptionContextValueSchema,
    GenerateDataKeyPairWithoutPlaintextRequest: GenerateDataKeyPairWithoutPlaintextRequestSchema,
    GenerateDataKeyPairWithoutPlaintextResponse: GenerateDataKeyPairWithoutPlaintextResponseSchema,
    GrantTokenList: GrantTokenListSchema,
    GrantTokenType: GrantTokenTypeSchema,
    InvalidGrantTokenException: InvalidGrantTokenExceptionSchema,
    InvalidKeyUsageException: InvalidKeyUsageExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    KeyUnavailableException: KeyUnavailableExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    NullableBooleanType: NullableBooleanTypeSchema,
    PublicKeyType: PublicKeyTypeSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetTrentserviceGeneratedatakeypairwithoutplaintextModel.GenerateDataKeyPairWithoutPlaintextHeaders,
      body: 'GenerateDataKeyPairWithoutPlaintextRequest',
      response: {
        200: 'GenerateDataKeyPairWithoutPlaintextResponse',
        480: 'NotFoundException',
        481: 'DisabledException',
        482: 'KeyUnavailableException',
        483: 'DependencyTimeoutException',
        484: 'InvalidKeyUsageException',
        485: 'InvalidGrantTokenException',
        486: 'KMSInternalException',
        487: 'KMSInvalidStateException',
        488: 'UnsupportedOperationException',
        489: 'DryRunOperationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a unique asymmetric data key pair for use outside of KMS. This operation returns a plaintext public key and a copy of the private key that is encrypted under the symmetric encryption KMS key you specify. Unlike <a>GenerateDataKeyPair</a>, this operation does not return a plaintext private key. The bytes in the keys are random; they are not related to the caller or to the KMS key that is used to encrypt the private key. </p> <p>You can use the public key that <code>GenerateDataKeyPairWithoutPlaintext</code> returns to encrypt data or verify a signature outside of KMS. Then, store the encrypted private key with the data. When you are ready to decrypt data or sign a message, you can use the <a>Decrypt</a> operation to decrypt the encrypted private key.</p> <p>To generate a data key pair, you must specify a symmetric encryption KMS key to encrypt the private key in a data key pair. You cannot use an asymmetric KMS key or a KMS key in a custom key store. To get the type and origin of your KMS key, use the <a>DescribeKey</a> operation. </p> <p>Use the <code>KeyPairSpec</code> parameter to choose an RSA or Elliptic Curve (ECC) data key pair. In China Regions, you can also choose an SM2 data key pair. KMS recommends that you use ECC key pairs for signing, and use RSA and SM2 key pairs for either encryption or signing, but not both. However, KMS cannot enforce any restrictions on the use of data key pairs outside of KMS.</p> <p> <code>GenerateDataKeyPairWithoutPlaintext</code> returns a unique data key pair for each request. The bytes in the key are not related to the caller or KMS key that is used to encrypt the private key. The public key is a DER-encoded X.509 SubjectPublicKeyInfo, as specified in <a href="https://tools.ietf.org/html/rfc5280">RFC 5280</a>.</p> <p>You can use an optional encryption context to add additional security to the encryption operation. If you specify an <code>EncryptionContext</code>, you must specify the same encryption context (a case-sensitive exact match) when decrypting the encrypted data key. Otherwise, the request to decrypt fails with an <code>InvalidCiphertextException</code>. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context">Encryption Context</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: Yes. To perform this operation with a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN in the value of the <code>KeyId</code> parameter.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:GenerateDataKeyPairWithoutPlaintext</a> (key policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>Decrypt</a> </p> </li> <li> <p> <a>Encrypt</a> </p> </li> <li> <p> <a>GenerateDataKey</a> </p> </li> <li> <p> <a>GenerateDataKeyPair</a> </p> </li> <li> <p> <a>GenerateDataKeyWithoutPlaintext</a> </p> </li> </ul>',
        operationId: 'GenerateDataKeyPairWithoutPlaintext',
      },
    },
  )
