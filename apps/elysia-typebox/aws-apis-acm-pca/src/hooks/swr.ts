import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetACMPrivateCACreateCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportKey() {
  return ['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport'] as const
}

export function getXAmzTargetACMPrivateCACreatePermissionKey() {
  return ['#X-Amz-Target=ACMPrivateCA.CreatePermission'] as const
}

export function getXAmzTargetACMPrivateCADeleteCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCADeletePermissionKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DeletePermission'] as const
}

export function getXAmzTargetACMPrivateCADeletePolicyKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DeletePolicy'] as const
}

export function getXAmzTargetACMPrivateCADescribeCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport'] as const
}

export function getXAmzTargetACMPrivateCAGetCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetCertificate'] as const
}

export function getXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate'] as const
}

export function getXAmzTargetACMPrivateCAGetCertificateAuthorityCsrKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr'] as const
}

export function getXAmzTargetACMPrivateCAGetPolicyKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetPolicy'] as const
}

export function getXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate'] as const
}

export function getXAmzTargetACMPrivateCAIssueCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.IssueCertificate'] as const
}

export function getXAmzTargetACMPrivateCAListCertificateAuthoritiesKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities'] as const
}

export function getXAmzTargetACMPrivateCAListPermissionsKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ListPermissions'] as const
}

export function getXAmzTargetACMPrivateCAListTagsKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ListTags'] as const
}

export function getXAmzTargetACMPrivateCAPutPolicyKey() {
  return ['#X-Amz-Target=ACMPrivateCA.PutPolicy'] as const
}

export function getXAmzTargetACMPrivateCARestoreCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCARevokeCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.RevokeCertificate'] as const
}

export function getXAmzTargetACMPrivateCATagCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCAUntagCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCAUpdateCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority'] as const
}

export function getPostXAmzTargetACMPrivateCACreateCertificateAuthorityKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCACreateCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCACreateCertificateAuthorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
    '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCACreatePermissionKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.CreatePermission',
    '/#X-Amz-Target=ACMPrivateCA.CreatePermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCACreatePermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCACreatePermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.CreatePermission'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCADeleteCertificateAuthorityKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCADeleteCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCADeleteCertificateAuthorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCADeletePermissionKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DeletePermission',
    '/#X-Amz-Target=ACMPrivateCA.DeletePermission',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCADeletePermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCADeletePermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.DeletePermission'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCADeletePolicyKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DeletePolicy',
    '/#X-Amz-Target=ACMPrivateCA.DeletePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCADeletePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCADeletePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.DeletePolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCADescribeCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
    '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAGetCertificateKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetCertificate',
    '/#X-Amz-Target=ACMPrivateCA.GetCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAGetCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAGetCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.GetCertificate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
    '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCsrKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr',
    '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAGetCertificateAuthorityCsr<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCsrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAGetPolicyKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetPolicy',
    '/#X-Amz-Target=ACMPrivateCA.GetPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAGetPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAGetPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.GetPolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate',
    '/#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAIssueCertificateKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.IssueCertificate',
    '/#X-Amz-Target=ACMPrivateCA.IssueCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAIssueCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAIssueCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.IssueCertificate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAListCertificateAuthoritiesKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities',
    '/#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAListCertificateAuthorities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAListCertificateAuthoritiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAListPermissionsKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ListPermissions',
    '/#X-Amz-Target=ACMPrivateCA.ListPermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAListPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAListPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.ListPermissions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAListTagsKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ListTags',
    '/#X-Amz-Target=ACMPrivateCA.ListTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAListTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.ListTags'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAPutPolicyKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.PutPolicy',
    '/#X-Amz-Target=ACMPrivateCA.PutPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAPutPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAPutPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.PutPolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCARestoreCertificateAuthorityKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCARestoreCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCARestoreCertificateAuthorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCARevokeCertificateKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.RevokeCertificate',
    '/#X-Amz-Target=ACMPrivateCA.RevokeCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCARevokeCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCARevokeCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.RevokeCertificate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCATagCertificateAuthorityKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCATagCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCATagCertificateAuthorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAUntagCertificateAuthorityKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAUntagCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAUntagCertificateAuthorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetACMPrivateCAUpdateCertificateAuthorityKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority',
    'POST',
  ] as const
}

export function usePostXAmzTargetACMPrivateCAUpdateCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetACMPrivateCAUpdateCertificateAuthorityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
