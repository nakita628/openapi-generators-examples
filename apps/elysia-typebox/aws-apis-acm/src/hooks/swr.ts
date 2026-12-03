import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetCertificateManagerAddTagsToCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.AddTagsToCertificate'] as const
}

export function getXAmzTargetCertificateManagerDeleteCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.DeleteCertificate'] as const
}

export function getXAmzTargetCertificateManagerDescribeCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.DescribeCertificate'] as const
}

export function getXAmzTargetCertificateManagerExportCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.ExportCertificate'] as const
}

export function getXAmzTargetCertificateManagerGetAccountConfigurationKey() {
  return ['#X-Amz-Target=CertificateManager.GetAccountConfiguration'] as const
}

export function getXAmzTargetCertificateManagerGetCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.GetCertificate'] as const
}

export function getXAmzTargetCertificateManagerImportCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.ImportCertificate'] as const
}

export function getXAmzTargetCertificateManagerListCertificatesKey() {
  return ['#X-Amz-Target=CertificateManager.ListCertificates'] as const
}

export function getXAmzTargetCertificateManagerListTagsForCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.ListTagsForCertificate'] as const
}

export function getXAmzTargetCertificateManagerPutAccountConfigurationKey() {
  return ['#X-Amz-Target=CertificateManager.PutAccountConfiguration'] as const
}

export function getXAmzTargetCertificateManagerRemoveTagsFromCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate'] as const
}

export function getXAmzTargetCertificateManagerRenewCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.RenewCertificate'] as const
}

export function getXAmzTargetCertificateManagerRequestCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.RequestCertificate'] as const
}

export function getXAmzTargetCertificateManagerResendValidationEmailKey() {
  return ['#X-Amz-Target=CertificateManager.ResendValidationEmail'] as const
}

export function getXAmzTargetCertificateManagerUpdateCertificateOptionsKey() {
  return ['#X-Amz-Target=CertificateManager.UpdateCertificateOptions'] as const
}

export function getPostXAmzTargetCertificateManagerAddTagsToCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.AddTagsToCertificate',
    '/#X-Amz-Target=CertificateManager.AddTagsToCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerAddTagsToCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerAddTagsToCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.AddTagsToCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerDeleteCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.DeleteCertificate',
    '/#X-Amz-Target=CertificateManager.DeleteCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerDeleteCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerDeleteCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.DeleteCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerDescribeCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.DescribeCertificate',
    '/#X-Amz-Target=CertificateManager.DescribeCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerDescribeCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerDescribeCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.DescribeCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerExportCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.ExportCertificate',
    '/#X-Amz-Target=CertificateManager.ExportCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerExportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerExportCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.ExportCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerGetAccountConfigurationKey() {
  return [
    '#X-Amz-Target=CertificateManager.GetAccountConfiguration',
    '/#X-Amz-Target=CertificateManager.GetAccountConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerGetAccountConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerGetAccountConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.GetAccountConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerGetCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.GetCertificate',
    '/#X-Amz-Target=CertificateManager.GetCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerGetCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerGetCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.GetCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerImportCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.ImportCertificate',
    '/#X-Amz-Target=CertificateManager.ImportCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerImportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerImportCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.ImportCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerListCertificatesKey() {
  return [
    '#X-Amz-Target=CertificateManager.ListCertificates',
    '/#X-Amz-Target=CertificateManager.ListCertificates',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerListCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerListCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.ListCertificates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerListTagsForCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.ListTagsForCertificate',
    '/#X-Amz-Target=CertificateManager.ListTagsForCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerListTagsForCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerListTagsForCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.ListTagsForCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerPutAccountConfigurationKey() {
  return [
    '#X-Amz-Target=CertificateManager.PutAccountConfiguration',
    '/#X-Amz-Target=CertificateManager.PutAccountConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerPutAccountConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerPutAccountConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.PutAccountConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerRemoveTagsFromCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate',
    '/#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerRemoveTagsFromCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerRemoveTagsFromCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerRenewCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.RenewCertificate',
    '/#X-Amz-Target=CertificateManager.RenewCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerRenewCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerRenewCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.RenewCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerRequestCertificateKey() {
  return [
    '#X-Amz-Target=CertificateManager.RequestCertificate',
    '/#X-Amz-Target=CertificateManager.RequestCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerRequestCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerRequestCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.RequestCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerResendValidationEmailKey() {
  return [
    '#X-Amz-Target=CertificateManager.ResendValidationEmail',
    '/#X-Amz-Target=CertificateManager.ResendValidationEmail',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerResendValidationEmail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerResendValidationEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.ResendValidationEmail'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCertificateManagerUpdateCertificateOptionsKey() {
  return [
    '#X-Amz-Target=CertificateManager.UpdateCertificateOptions',
    '/#X-Amz-Target=CertificateManager.UpdateCertificateOptions',
    'POST',
  ] as const
}

export function usePostXAmzTargetCertificateManagerUpdateCertificateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCertificateManagerUpdateCertificateOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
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
              (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CertificateManager.UpdateCertificateOptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
