import { Elysia } from 'elysia'
import {
  AttestationDocumentTypeSchema,
  CiphertextTypeSchema,
  CustomKeyStoreIdTypeSchema,
  CustomKeyStoreInvalidStateExceptionSchema,
  CustomKeyStoreNotFoundExceptionSchema,
  DependencyTimeoutExceptionSchema,
  GenerateRandomRequestSchema,
  GenerateRandomResponseSchema,
  KMSInternalExceptionSchema,
  KeyEncryptionMechanismSchema,
  NumberOfBytesTypeSchema,
  PlaintextTypeSchema,
  RecipientInfoSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceGeneraterandomModel } from './model'

export const xAmzTargetTrentserviceGeneraterandom = new Elysia()
  .model({
    AttestationDocumentType: AttestationDocumentTypeSchema,
    CiphertextType: CiphertextTypeSchema,
    CustomKeyStoreIdType: CustomKeyStoreIdTypeSchema,
    CustomKeyStoreInvalidStateException: CustomKeyStoreInvalidStateExceptionSchema,
    CustomKeyStoreNotFoundException: CustomKeyStoreNotFoundExceptionSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    GenerateRandomRequest: GenerateRandomRequestSchema,
    GenerateRandomResponse: GenerateRandomResponseSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KeyEncryptionMechanism: KeyEncryptionMechanismSchema,
    NumberOfBytesType: NumberOfBytesTypeSchema,
    PlaintextType: PlaintextTypeSchema,
    RecipientInfo: RecipientInfoSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=TrentService.GenerateRandom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTrentserviceGeneraterandomModel.GenerateRandomHeaders,
    body: 'GenerateRandomRequest',
    response: {
      200: 'GenerateRandomResponse',
      480: 'DependencyTimeoutException',
      481: 'KMSInternalException',
      482: 'UnsupportedOperationException',
      483: 'CustomKeyStoreNotFoundException',
      484: 'CustomKeyStoreInvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a random byte string that is cryptographically secure.</p> <p>You must use the <code>NumberOfBytes</code> parameter to specify the length of the random byte string. There is no default value for string length.</p> <p>By default, the random byte string is generated in KMS. To generate the byte string in the CloudHSM cluster associated with an CloudHSM key store, use the <code>CustomKeyStoreId</code> parameter.</p> <p> <code>GenerateRandom</code> also supports <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitro-enclave.html">Amazon Web Services Nitro Enclaves</a>, which provide an isolated compute environment in Amazon EC2. To call <code>GenerateRandom</code> for a Nitro enclave, use the <a href="https://docs.aws.amazon.com/enclaves/latest/user/developing-applications.html#sdk">Amazon Web Services Nitro Enclaves SDK</a> or any Amazon Web Services SDK. Use the <code>Recipient</code> parameter to provide the attestation document for the enclave. Instead of plaintext bytes, the response includes the plaintext bytes encrypted under the public key from the attestation document (<code>CiphertextForRecipient</code>).For information about the interaction between KMS and Amazon Web Services Nitro Enclaves, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/services-nitro-enclaves.html">How Amazon Web Services Nitro Enclaves uses KMS</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>For more information about entropy and random number generation, see <a href="https://docs.aws.amazon.com/kms/latest/cryptographic-details/">Key Management Service Cryptographic Details</a>.</p> <p> <b>Cross-account use</b>: Not applicable. <code>GenerateRandom</code> does not use any account-specific resources, such as KMS keys.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:GenerateRandom</a> (IAM policy)</p>',
      operationId: 'GenerateRandom',
    },
  })
