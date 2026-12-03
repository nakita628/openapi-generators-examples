import { Elysia, t } from 'elysia'
import {
  AwsAccountIdSchema,
  CertificateSchema,
  CertificateArnSchema,
  CertificateDescriptionSchema,
  CertificateIdSchema,
  CertificateModeSchema,
  CertificatePemSchema,
  CertificateStateExceptionSchema,
  CertificateStatusSchema,
  CertificateValiditySchema,
  CertificatesSchema,
  CreateCertificateFromCsrResponseSchema,
  CustomerVersionSchema,
  DateTypeSchema,
  DeleteConflictExceptionSchema,
  DescribeCertificateResponseSchema,
  GenerationIdSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCertificatesResponseSchema,
  MarkerSchema,
  MessageSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TransferDataSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { CertificatesModel } from './model'

export const certificates = new Elysia()
  .model({
    AwsAccountId: AwsAccountIdSchema,
    Certificate: CertificateSchema,
    CertificateArn: CertificateArnSchema,
    CertificateDescription: CertificateDescriptionSchema,
    CertificateId: CertificateIdSchema,
    CertificateMode: CertificateModeSchema,
    CertificatePem: CertificatePemSchema,
    CertificateStateException: CertificateStateExceptionSchema,
    CertificateStatus: CertificateStatusSchema,
    CertificateValidity: CertificateValiditySchema,
    Certificates: CertificatesSchema,
    CreateCertificateFromCsrResponse: CreateCertificateFromCsrResponseSchema,
    CustomerVersion: CustomerVersionSchema,
    DateType: DateTypeSchema,
    DeleteConflictException: DeleteConflictExceptionSchema,
    DescribeCertificateResponse: DescribeCertificateResponseSchema,
    GenerationId: GenerationIdSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListCertificatesResponse: ListCertificatesResponseSchema,
    Marker: MarkerSchema,
    Message: MessageSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TransferData: TransferDataSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/certificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CertificatesModel.ListCertificatesQuery,
    headers: CertificatesModel.ListCertificatesHeaders,
    response: {
      200: 'ListCertificatesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the certificates registered in your Amazon Web Services account.</p> <p>The results are paginated with a default page size of 25. You can use the returned marker to retrieve additional results.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCertificates</a> action.</p>',
      operationId: 'ListCertificates',
    },
  })
  .post('/certificates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: CertificatesModel.CreateCertificateFromCsrQuery,
    headers: CertificatesModel.CreateCertificateFromCsrHeaders,
    body: CertificatesModel.CreateCertificateFromCsrBody,
    response: {
      200: 'CreateCertificateFromCsrResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an X.509 certificate using the specified certificate signing request. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateCertificateFromCsr</a> action. </p> <note> <p>The CSR must include a public key that is either an RSA key with a length of at least 2048 bits or an ECC key from NIST P-25 or NIST P-384 curves. For supported certificates, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html#x509-cert-algorithms"> Certificate signing algorithms supported by IoT</a>. </p> </note> <note> <p>Reusing the same certificate signing request (CSR) results in a distinct certificate.</p> </note> <p>You can create multiple certificates in a batch by creating a directory, copying multiple <code>.csr</code> files into that directory, and then specifying that directory on the command line. The following commands show how to create a batch of certificates given a batch of CSRs. In the following commands, we assume that a set of CSRs are located inside of the directory my-csr-directory:</p> <p>On Linux and OS X, the command is: </p> <p> <code>$ ls my-csr-directory/ | xargs -I {} aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/{}</code> </p> <p>This command lists all of the CSRs in my-csr-directory and pipes each CSR file name to the <code>aws iot create-certificate-from-csr</code> Amazon Web Services CLI command to create a certificate for the corresponding CSR. </p> <p>You can also run the <code>aws iot create-certificate-from-csr</code> part of the command in parallel to speed up the certificate creation process:</p> <p> <code>$ ls my-csr-directory/ | xargs -P 10 -I {} aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/{} </code> </p> <p>On Windows PowerShell, the command to create certificates for all CSRs in my-csr-directory is:</p> <p> <code>&gt; ls -Name my-csr-directory | %{aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/$_} </code> </p> <p>On a Windows command prompt, the command to create certificates for all CSRs in my-csr-directory is:</p> <p> <code>&gt; forfiles /p my-csr-directory /c "cmd /c aws iot create-certificate-from-csr --certificate-signing-request file://@path" </code> </p>',
      operationId: 'CreateCertificateFromCsr',
    },
  })
  .get('/certificates/:certificateId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CertificatesModel.DescribeCertificateParams,
    headers: CertificatesModel.DescribeCertificateHeaders,
    response: {
      200: 'DescribeCertificateResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the specified certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCertificate</a> action.</p>',
      operationId: 'DescribeCertificate',
    },
  })
  .delete('/certificates/:certificateId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CertificatesModel.DeleteCertificateParams,
    query: CertificatesModel.DeleteCertificateQuery,
    headers: CertificatesModel.DeleteCertificateHeaders,
    response: {
      200: t.Void(),
      480: 'CertificateStateException',
      481: 'DeleteConflictException',
      482: 'InvalidRequestException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ServiceUnavailableException',
      486: 'InternalFailureException',
      487: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified certificate.</p> <p>A certificate cannot be deleted if it has a policy or IoT thing attached to it or if its status is set to ACTIVE. To delete a certificate, first use the <a>DetachPolicy</a> action to detach all policies. Next, use the <a>UpdateCertificate</a> action to set the certificate to the INACTIVE status.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCertificate</a> action.</p>',
      operationId: 'DeleteCertificate',
    },
  })
