import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAddToCollectionKey() {
  return ['AddToCollection'] as const
}

export function getCSVtoJSONKey() {
  return ['CSVtoJSON'] as const
}

export function getCalculateAbsoluteKey() {
  return ['CalculateAbsolute'] as const
}

export function getCalculateAdditionKey() {
  return ['CalculateAddition'] as const
}

export function getCalculateAverageKey() {
  return ['CalculateAverage'] as const
}

export function getCalculateCosineKey() {
  return ['CalculateCosine'] as const
}

export function getCalculateDivisionKey() {
  return ['CalculateDivision'] as const
}

export function getCalculateLogarithmKey() {
  return ['CalculateLogarithm'] as const
}

export function getCalculateMedianKey() {
  return ['CalculateMedian'] as const
}

export function getCalculateMinMaxKey() {
  return ['CalculateMinMax'] as const
}

export function getCalculateModuloKey() {
  return ['CalculateModulo'] as const
}

export function getCalculateMultiplicationKey() {
  return ['CalculateMultiplication'] as const
}

export function getCalculateNthRootKey() {
  return ['CalculateNthRoot'] as const
}

export function getCalculatePowerKey() {
  return ['CalculatePower'] as const
}

export function getCalculateSineKey() {
  return ['CalculateSine'] as const
}

export function getCalculateSquareRootKey() {
  return ['CalculateSquareRoot'] as const
}

export function getCalculateSubtractionKey() {
  return ['CalculateSubtraction'] as const
}

export function getCalculateSumKey() {
  return ['CalculateSum'] as const
}

export function getCalculateTangentKey() {
  return ['CalculateTangent'] as const
}

export function getCalculateVarianceKey() {
  return ['CalculateVariance'] as const
}

export function getCollectionContainsNumberKey() {
  return ['CollectionContainsNumber'] as const
}

export function getCollectionContainsStringKey() {
  return ['CollectionContainsString'] as const
}

export function getCollectionEndsWithStringKey() {
  return ['CollectionEndsWithString'] as const
}

export function getCollectionStartsWithStringKey() {
  return ['CollectionStartsWithString'] as const
}

export function getCollectionToJSONKey() {
  return ['CollectionToJSON'] as const
}

export function getCollectionToXMLKey() {
  return ['CollectionToXML'] as const
}

export function getCompareStringsKey() {
  return ['CompareStrings'] as const
}

export function getContainsStringKey() {
  return ['ContainsString'] as const
}

export function getConvertAngleKey() {
  return ['ConvertAngle'] as const
}

export function getConvertAreaKey() {
  return ['ConvertArea'] as const
}

export function getConvertCaseKey() {
  return ['ConvertCase'] as const
}

export function getConvertCurrencyKey() {
  return ['ConvertCurrency'] as const
}

export function getConvertDistanceKey() {
  return ['ConvertDistance'] as const
}

export function getConvertDurationKey() {
  return ['ConvertDuration'] as const
}

export function getConvertEnergyKey() {
  return ['ConvertEnergy'] as const
}

export function getConvertImageKey() {
  return ['ConvertImage'] as const
}

export function getConvertPowerKey() {
  return ['ConvertPower'] as const
}

export function getConvertSpeedKey() {
  return ['ConvertSpeed'] as const
}

export function getConvertTemperatureKey() {
  return ['ConvertTemperature'] as const
}

export function getConvertVolumeKey() {
  return ['ConvertVolume'] as const
}

export function getConvertWeightKey() {
  return ['ConvertWeight'] as const
}

export function getCountCollectionKey() {
  return ['CountCollection'] as const
}

export function getCropImageKey() {
  return ['CropImage'] as const
}

export function getDateTimeDifferenceKey() {
  return ['DateTimeDifference'] as const
}

export function getDateTimeInfoKey() {
  return ['DateTimeInfo'] as const
}

export function getDecodeStringKey() {
  return ['DecodeString'] as const
}

export function getEncodeStringKey() {
  return ['EncodeString'] as const
}

export function getFileToStringKey() {
  return ['FileToString'] as const
}

export function getFilterCollectionKey() {
  return ['FilterCollection'] as const
}

export function getFlipImageKey() {
  return ['FlipImage'] as const
}

export function getFormatCurrencyKey() {
  return ['FormatCurrency'] as const
}

export function getFormatDateTimeKey() {
  return ['FormatDateTime'] as const
}

export function getGenerateGuidKey() {
  return ['GenerateGuid'] as const
}

export function getGenerateHashKey() {
  return ['GenerateHash'] as const
}

export function getGenerateQRCodeKey() {
  return ['GenerateQRCode'] as const
}

export function getJSONtoCSVKey() {
  return ['JSONtoCSV'] as const
}

export function getJSONtoHTMLKey() {
  return ['JSONtoHTML'] as const
}

export function getJSONtoXMLKey() {
  return ['JSONtoXML'] as const
}

export function getJoinStringsKey() {
  return ['JoinStrings'] as const
}

export function getMarketIndexKey() {
  return ['MarketIndex'] as const
}

export function getQueryJSONKey() {
  return ['QueryJSON'] as const
}

export function getQueryXMLKey() {
  return ['QueryXML'] as const
}

export function getRandomNumberKey() {
  return ['RandomNumber'] as const
}

export function getRedactStringKey() {
  return ['RedactString'] as const
}

export function getRemoveFromCollectionKey() {
  return ['RemoveFromCollection'] as const
}

export function getReplaceStringKey() {
  return ['ReplaceString'] as const
}

export function getReplaceValuesInCollectionKey() {
  return ['ReplaceValuesInCollection'] as const
}

export function getResizeImageKey() {
  return ['ResizeImage'] as const
}

export function getRotateImageKey() {
  return ['RotateImage'] as const
}

export function getRoundNumberKey() {
  return ['RoundNumber'] as const
}

export function getShortenLinkKey() {
  return ['ShortenLink'] as const
}

export function getSortCollectionKey() {
  return ['SortCollection'] as const
}

export function getSpeechToTextKey() {
  return ['SpeechToText'] as const
}

export function getSplitCollectionKey() {
  return ['SplitCollection'] as const
}

export function getSplitStringKey() {
  return ['SplitString'] as const
}

export function getStandardDeviationKey() {
  return ['StandardDeviation'] as const
}

export function getStockPricesKey() {
  return ['StockPrices'] as const
}

export function getStringToFileKey() {
  return ['StringToFile'] as const
}

export function getTextToSpeechKey() {
  return ['TextToSpeech'] as const
}

export function getTranslateStringKey() {
  return ['TranslateString'] as const
}

export function getTrimStringKey() {
  return ['TrimString'] as const
}

export function getURLDecodeKey() {
  return ['URLDecode'] as const
}

export function getURLEncodeKey() {
  return ['URLEncode'] as const
}

export function getValidateEmailKey() {
  return ['ValidateEmail'] as const
}

export function getVerifyHashKey() {
  return ['VerifyHash'] as const
}

export function getWatermarkImageKey() {
  return ['WatermarkImage'] as const
}

export function getWorldTimeKey() {
  return ['WorldTime'] as const
}

export function getXMLtoJSONKey() {
  return ['XMLtoJSON'] as const
}

export function getPostAddToCollectionKey() {
  return ['AddToCollection', '/AddToCollection', 'POST'] as const
}

export function usePostAddToCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.AddToCollection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.AddToCollection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.AddToCollection.post>[0]
      options?: Parameters<typeof client.AddToCollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddToCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.AddToCollection.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.AddToCollection.post>[0]
        options?: Parameters<typeof client.AddToCollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.AddToCollection.post>[0]
            options?: Parameters<typeof client.AddToCollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.AddToCollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCSVtoJSONKey() {
  return ['CSVtoJSON', '/CSVtoJSON', 'POST'] as const
}

export function usePostCSVtoJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.CSVtoJSON.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CSVtoJSON.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CSVtoJSON.post>[0]
      options?: Parameters<typeof client.CSVtoJSON.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCSVtoJSONKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CSVtoJSON.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CSVtoJSON.post>[0]
        options?: Parameters<typeof client.CSVtoJSON.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CSVtoJSON.post>[0]
            options?: Parameters<typeof client.CSVtoJSON.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CSVtoJSON.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateAbsoluteKey() {
  return ['CalculateAbsolute', '/CalculateAbsolute', 'POST'] as const
}

export function usePostCalculateAbsolute<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAbsolute.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateAbsolute.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateAbsolute.post>[0]
      options?: Parameters<typeof client.CalculateAbsolute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateAbsoluteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateAbsolute.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateAbsolute.post>[0]
        options?: Parameters<typeof client.CalculateAbsolute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateAbsolute.post>[0]
            options?: Parameters<typeof client.CalculateAbsolute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateAbsolute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateAdditionKey() {
  return ['CalculateAddition', '/CalculateAddition', 'POST'] as const
}

export function usePostCalculateAddition<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAddition.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateAddition.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateAddition.post>[0]
      options?: Parameters<typeof client.CalculateAddition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateAdditionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateAddition.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateAddition.post>[0]
        options?: Parameters<typeof client.CalculateAddition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateAddition.post>[0]
            options?: Parameters<typeof client.CalculateAddition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateAddition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateAverageKey() {
  return ['CalculateAverage', '/CalculateAverage', 'POST'] as const
}

export function usePostCalculateAverage<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAverage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateAverage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateAverage.post>[0]
      options?: Parameters<typeof client.CalculateAverage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateAverageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateAverage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateAverage.post>[0]
        options?: Parameters<typeof client.CalculateAverage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateAverage.post>[0]
            options?: Parameters<typeof client.CalculateAverage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateAverage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateCosineKey() {
  return ['CalculateCosine', '/CalculateCosine', 'POST'] as const
}

export function usePostCalculateCosine<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateCosine.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateCosine.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateCosine.post>[0]
      options?: Parameters<typeof client.CalculateCosine.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateCosineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateCosine.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateCosine.post>[0]
        options?: Parameters<typeof client.CalculateCosine.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateCosine.post>[0]
            options?: Parameters<typeof client.CalculateCosine.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateCosine.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateDivisionKey() {
  return ['CalculateDivision', '/CalculateDivision', 'POST'] as const
}

export function usePostCalculateDivision<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateDivision.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateDivision.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateDivision.post>[0]
      options?: Parameters<typeof client.CalculateDivision.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateDivisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateDivision.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateDivision.post>[0]
        options?: Parameters<typeof client.CalculateDivision.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateDivision.post>[0]
            options?: Parameters<typeof client.CalculateDivision.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateDivision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateLogarithmKey() {
  return ['CalculateLogarithm', '/CalculateLogarithm', 'POST'] as const
}

export function usePostCalculateLogarithm<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateLogarithm.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateLogarithm.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateLogarithm.post>[0]
      options?: Parameters<typeof client.CalculateLogarithm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateLogarithmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateLogarithm.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateLogarithm.post>[0]
        options?: Parameters<typeof client.CalculateLogarithm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateLogarithm.post>[0]
            options?: Parameters<typeof client.CalculateLogarithm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateLogarithm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateMedianKey() {
  return ['CalculateMedian', '/CalculateMedian', 'POST'] as const
}

export function usePostCalculateMedian<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMedian.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateMedian.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateMedian.post>[0]
      options?: Parameters<typeof client.CalculateMedian.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateMedianKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateMedian.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateMedian.post>[0]
        options?: Parameters<typeof client.CalculateMedian.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateMedian.post>[0]
            options?: Parameters<typeof client.CalculateMedian.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateMedian.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateMinMaxKey() {
  return ['CalculateMinMax', '/CalculateMinMax', 'POST'] as const
}

export function usePostCalculateMinMax<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMinMax.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateMinMax.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateMinMax.post>[0]
      options?: Parameters<typeof client.CalculateMinMax.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateMinMaxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateMinMax.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateMinMax.post>[0]
        options?: Parameters<typeof client.CalculateMinMax.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateMinMax.post>[0]
            options?: Parameters<typeof client.CalculateMinMax.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateMinMax.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateModuloKey() {
  return ['CalculateModulo', '/CalculateModulo', 'POST'] as const
}

export function usePostCalculateModulo<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateModulo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateModulo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateModulo.post>[0]
      options?: Parameters<typeof client.CalculateModulo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateModuloKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateModulo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateModulo.post>[0]
        options?: Parameters<typeof client.CalculateModulo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateModulo.post>[0]
            options?: Parameters<typeof client.CalculateModulo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateModulo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateMultiplicationKey() {
  return ['CalculateMultiplication', '/CalculateMultiplication', 'POST'] as const
}

export function usePostCalculateMultiplication<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMultiplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CalculateMultiplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateMultiplication.post>[0]
      options?: Parameters<typeof client.CalculateMultiplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateMultiplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CalculateMultiplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateMultiplication.post>[0]
        options?: Parameters<typeof client.CalculateMultiplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateMultiplication.post>[0]
            options?: Parameters<typeof client.CalculateMultiplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateMultiplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateNthRootKey() {
  return ['CalculateNthRoot', '/CalculateNthRoot', 'POST'] as const
}

export function usePostCalculateNthRoot<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateNthRoot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateNthRoot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateNthRoot.post>[0]
      options?: Parameters<typeof client.CalculateNthRoot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateNthRootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateNthRoot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateNthRoot.post>[0]
        options?: Parameters<typeof client.CalculateNthRoot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateNthRoot.post>[0]
            options?: Parameters<typeof client.CalculateNthRoot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateNthRoot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculatePowerKey() {
  return ['CalculatePower', '/CalculatePower', 'POST'] as const
}

export function usePostCalculatePower<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculatePower.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculatePower.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculatePower.post>[0]
      options?: Parameters<typeof client.CalculatePower.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculatePowerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculatePower.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculatePower.post>[0]
        options?: Parameters<typeof client.CalculatePower.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculatePower.post>[0]
            options?: Parameters<typeof client.CalculatePower.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculatePower.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateSineKey() {
  return ['CalculateSine', '/CalculateSine', 'POST'] as const
}

export function usePostCalculateSine<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSine.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateSine.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateSine.post>[0]
      options?: Parameters<typeof client.CalculateSine.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateSineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateSine.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateSine.post>[0]
        options?: Parameters<typeof client.CalculateSine.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateSine.post>[0]
            options?: Parameters<typeof client.CalculateSine.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateSine.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateSquareRootKey() {
  return ['CalculateSquareRoot', '/CalculateSquareRoot', 'POST'] as const
}

export function usePostCalculateSquareRoot<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSquareRoot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateSquareRoot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateSquareRoot.post>[0]
      options?: Parameters<typeof client.CalculateSquareRoot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateSquareRootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateSquareRoot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateSquareRoot.post>[0]
        options?: Parameters<typeof client.CalculateSquareRoot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateSquareRoot.post>[0]
            options?: Parameters<typeof client.CalculateSquareRoot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateSquareRoot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateSubtractionKey() {
  return ['CalculateSubtraction', '/CalculateSubtraction', 'POST'] as const
}

export function usePostCalculateSubtraction<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSubtraction.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateSubtraction.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateSubtraction.post>[0]
      options?: Parameters<typeof client.CalculateSubtraction.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateSubtractionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CalculateSubtraction.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateSubtraction.post>[0]
        options?: Parameters<typeof client.CalculateSubtraction.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateSubtraction.post>[0]
            options?: Parameters<typeof client.CalculateSubtraction.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateSubtraction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateSumKey() {
  return ['CalculateSum', '/CalculateSum', 'POST'] as const
}

export function usePostCalculateSum<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSum.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateSum.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateSum.post>[0]
      options?: Parameters<typeof client.CalculateSum.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateSumKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateSum.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateSum.post>[0]
        options?: Parameters<typeof client.CalculateSum.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateSum.post>[0]
            options?: Parameters<typeof client.CalculateSum.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateSum.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateTangentKey() {
  return ['CalculateTangent', '/CalculateTangent', 'POST'] as const
}

export function usePostCalculateTangent<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateTangent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateTangent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateTangent.post>[0]
      options?: Parameters<typeof client.CalculateTangent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateTangentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateTangent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateTangent.post>[0]
        options?: Parameters<typeof client.CalculateTangent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateTangent.post>[0]
            options?: Parameters<typeof client.CalculateTangent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateTangent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateVarianceKey() {
  return ['CalculateVariance', '/CalculateVariance', 'POST'] as const
}

export function usePostCalculateVariance<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateVariance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CalculateVariance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CalculateVariance.post>[0]
      options?: Parameters<typeof client.CalculateVariance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateVarianceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CalculateVariance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CalculateVariance.post>[0]
        options?: Parameters<typeof client.CalculateVariance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CalculateVariance.post>[0]
            options?: Parameters<typeof client.CalculateVariance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CalculateVariance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionContainsNumberKey() {
  return ['CollectionContainsNumber', '/CollectionContainsNumber', 'POST'] as const
}

export function usePostCollectionContainsNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionContainsNumber.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CollectionContainsNumber.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CollectionContainsNumber.post>[0]
      options?: Parameters<typeof client.CollectionContainsNumber.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionContainsNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CollectionContainsNumber.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CollectionContainsNumber.post>[0]
        options?: Parameters<typeof client.CollectionContainsNumber.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CollectionContainsNumber.post>[0]
            options?: Parameters<typeof client.CollectionContainsNumber.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CollectionContainsNumber.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionContainsStringKey() {
  return ['CollectionContainsString', '/CollectionContainsString', 'POST'] as const
}

export function usePostCollectionContainsString<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionContainsString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CollectionContainsString.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CollectionContainsString.post>[0]
      options?: Parameters<typeof client.CollectionContainsString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionContainsStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CollectionContainsString.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CollectionContainsString.post>[0]
        options?: Parameters<typeof client.CollectionContainsString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CollectionContainsString.post>[0]
            options?: Parameters<typeof client.CollectionContainsString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CollectionContainsString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionEndsWithStringKey() {
  return ['CollectionEndsWithString', '/CollectionEndsWithString', 'POST'] as const
}

export function usePostCollectionEndsWithString<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionEndsWithString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CollectionEndsWithString.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CollectionEndsWithString.post>[0]
      options?: Parameters<typeof client.CollectionEndsWithString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionEndsWithStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CollectionEndsWithString.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CollectionEndsWithString.post>[0]
        options?: Parameters<typeof client.CollectionEndsWithString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CollectionEndsWithString.post>[0]
            options?: Parameters<typeof client.CollectionEndsWithString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CollectionEndsWithString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionStartsWithStringKey() {
  return ['CollectionStartsWithString', '/CollectionStartsWithString', 'POST'] as const
}

export function usePostCollectionStartsWithString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CollectionStartsWithString.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.CollectionStartsWithString.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CollectionStartsWithString.post>[0]
      options?: Parameters<typeof client.CollectionStartsWithString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionStartsWithStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.CollectionStartsWithString.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CollectionStartsWithString.post>[0]
        options?: Parameters<typeof client.CollectionStartsWithString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CollectionStartsWithString.post>[0]
            options?: Parameters<typeof client.CollectionStartsWithString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CollectionStartsWithString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionToJSONKey() {
  return ['CollectionToJSON', '/CollectionToJSON', 'POST'] as const
}

export function usePostCollectionToJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionToJSON.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CollectionToJSON.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CollectionToJSON.post>[0]
      options?: Parameters<typeof client.CollectionToJSON.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionToJSONKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CollectionToJSON.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CollectionToJSON.post>[0]
        options?: Parameters<typeof client.CollectionToJSON.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CollectionToJSON.post>[0]
            options?: Parameters<typeof client.CollectionToJSON.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CollectionToJSON.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionToXMLKey() {
  return ['CollectionToXML', '/CollectionToXML', 'POST'] as const
}

export function usePostCollectionToXML<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionToXML.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CollectionToXML.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CollectionToXML.post>[0]
      options?: Parameters<typeof client.CollectionToXML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionToXMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CollectionToXML.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CollectionToXML.post>[0]
        options?: Parameters<typeof client.CollectionToXML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CollectionToXML.post>[0]
            options?: Parameters<typeof client.CollectionToXML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CollectionToXML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompareStringsKey() {
  return ['CompareStrings', '/CompareStrings', 'POST'] as const
}

export function usePostCompareStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.CompareStrings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CompareStrings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CompareStrings.post>[0]
      options?: Parameters<typeof client.CompareStrings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompareStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CompareStrings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CompareStrings.post>[0]
        options?: Parameters<typeof client.CompareStrings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CompareStrings.post>[0]
            options?: Parameters<typeof client.CompareStrings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CompareStrings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContainsStringKey() {
  return ['ContainsString', '/ContainsString', 'POST'] as const
}

export function usePostContainsString<
  TError = Exclude<Awaited<ReturnType<typeof client.ContainsString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ContainsString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ContainsString.post>[0]
      options?: Parameters<typeof client.ContainsString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContainsStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ContainsString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ContainsString.post>[0]
        options?: Parameters<typeof client.ContainsString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ContainsString.post>[0]
            options?: Parameters<typeof client.ContainsString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ContainsString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertAngleKey() {
  return ['ConvertAngle', '/ConvertAngle', 'POST'] as const
}

export function usePostConvertAngle<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertAngle.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertAngle.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertAngle.post>[0]
      options?: Parameters<typeof client.ConvertAngle.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertAngleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertAngle.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertAngle.post>[0]
        options?: Parameters<typeof client.ConvertAngle.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertAngle.post>[0]
            options?: Parameters<typeof client.ConvertAngle.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertAngle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertAreaKey() {
  return ['ConvertArea', '/ConvertArea', 'POST'] as const
}

export function usePostConvertArea<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertArea.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertArea.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertArea.post>[0]
      options?: Parameters<typeof client.ConvertArea.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertAreaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertArea.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertArea.post>[0]
        options?: Parameters<typeof client.ConvertArea.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertArea.post>[0]
            options?: Parameters<typeof client.ConvertArea.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertArea.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertCaseKey() {
  return ['ConvertCase', '/ConvertCase', 'POST'] as const
}

export function usePostConvertCase<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertCase.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertCase.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertCase.post>[0]
      options?: Parameters<typeof client.ConvertCase.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertCaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertCase.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertCase.post>[0]
        options?: Parameters<typeof client.ConvertCase.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertCase.post>[0]
            options?: Parameters<typeof client.ConvertCase.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertCase.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertCurrencyKey() {
  return ['ConvertCurrency', '/ConvertCurrency', 'POST'] as const
}

export function usePostConvertCurrency<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertCurrency.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertCurrency.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertCurrency.post>[0]
      options?: Parameters<typeof client.ConvertCurrency.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertCurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertCurrency.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertCurrency.post>[0]
        options?: Parameters<typeof client.ConvertCurrency.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertCurrency.post>[0]
            options?: Parameters<typeof client.ConvertCurrency.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertCurrency.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertDistanceKey() {
  return ['ConvertDistance', '/ConvertDistance', 'POST'] as const
}

export function usePostConvertDistance<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertDistance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertDistance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertDistance.post>[0]
      options?: Parameters<typeof client.ConvertDistance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertDistanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertDistance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertDistance.post>[0]
        options?: Parameters<typeof client.ConvertDistance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertDistance.post>[0]
            options?: Parameters<typeof client.ConvertDistance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertDistance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertDurationKey() {
  return ['ConvertDuration', '/ConvertDuration', 'POST'] as const
}

export function usePostConvertDuration<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertDuration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertDuration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertDuration.post>[0]
      options?: Parameters<typeof client.ConvertDuration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertDurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertDuration.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertDuration.post>[0]
        options?: Parameters<typeof client.ConvertDuration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertDuration.post>[0]
            options?: Parameters<typeof client.ConvertDuration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertDuration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertEnergyKey() {
  return ['ConvertEnergy', '/ConvertEnergy', 'POST'] as const
}

export function usePostConvertEnergy<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertEnergy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertEnergy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertEnergy.post>[0]
      options?: Parameters<typeof client.ConvertEnergy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertEnergyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertEnergy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertEnergy.post>[0]
        options?: Parameters<typeof client.ConvertEnergy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertEnergy.post>[0]
            options?: Parameters<typeof client.ConvertEnergy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertEnergy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertImageKey() {
  return ['ConvertImage', '/ConvertImage', 'POST'] as const
}

export function usePostConvertImage<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertImage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertImage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertImage.post>[0]
      options?: Parameters<typeof client.ConvertImage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertImage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertImage.post>[0]
        options?: Parameters<typeof client.ConvertImage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertImage.post>[0]
            options?: Parameters<typeof client.ConvertImage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertPowerKey() {
  return ['ConvertPower', '/ConvertPower', 'POST'] as const
}

export function usePostConvertPower<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertPower.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertPower.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertPower.post>[0]
      options?: Parameters<typeof client.ConvertPower.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertPowerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertPower.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertPower.post>[0]
        options?: Parameters<typeof client.ConvertPower.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertPower.post>[0]
            options?: Parameters<typeof client.ConvertPower.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertPower.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertSpeedKey() {
  return ['ConvertSpeed', '/ConvertSpeed', 'POST'] as const
}

export function usePostConvertSpeed<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertSpeed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertSpeed.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertSpeed.post>[0]
      options?: Parameters<typeof client.ConvertSpeed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertSpeedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertSpeed.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertSpeed.post>[0]
        options?: Parameters<typeof client.ConvertSpeed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertSpeed.post>[0]
            options?: Parameters<typeof client.ConvertSpeed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertSpeed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertTemperatureKey() {
  return ['ConvertTemperature', '/ConvertTemperature', 'POST'] as const
}

export function usePostConvertTemperature<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertTemperature.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertTemperature.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertTemperature.post>[0]
      options?: Parameters<typeof client.ConvertTemperature.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertTemperatureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertTemperature.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertTemperature.post>[0]
        options?: Parameters<typeof client.ConvertTemperature.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertTemperature.post>[0]
            options?: Parameters<typeof client.ConvertTemperature.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertTemperature.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertVolumeKey() {
  return ['ConvertVolume', '/ConvertVolume', 'POST'] as const
}

export function usePostConvertVolume<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertVolume.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertVolume.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertVolume.post>[0]
      options?: Parameters<typeof client.ConvertVolume.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertVolume.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertVolume.post>[0]
        options?: Parameters<typeof client.ConvertVolume.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertVolume.post>[0]
            options?: Parameters<typeof client.ConvertVolume.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertVolume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConvertWeightKey() {
  return ['ConvertWeight', '/ConvertWeight', 'POST'] as const
}

export function usePostConvertWeight<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertWeight.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ConvertWeight.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ConvertWeight.post>[0]
      options?: Parameters<typeof client.ConvertWeight.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConvertWeightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ConvertWeight.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ConvertWeight.post>[0]
        options?: Parameters<typeof client.ConvertWeight.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ConvertWeight.post>[0]
            options?: Parameters<typeof client.ConvertWeight.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ConvertWeight.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCountCollectionKey() {
  return ['CountCollection', '/CountCollection', 'POST'] as const
}

export function usePostCountCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.CountCollection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CountCollection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CountCollection.post>[0]
      options?: Parameters<typeof client.CountCollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCountCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CountCollection.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CountCollection.post>[0]
        options?: Parameters<typeof client.CountCollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CountCollection.post>[0]
            options?: Parameters<typeof client.CountCollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CountCollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCropImageKey() {
  return ['CropImage', '/CropImage', 'POST'] as const
}

export function usePostCropImage<
  TError = Exclude<Awaited<ReturnType<typeof client.CropImage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.CropImage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.CropImage.post>[0]
      options?: Parameters<typeof client.CropImage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCropImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.CropImage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.CropImage.post>[0]
        options?: Parameters<typeof client.CropImage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.CropImage.post>[0]
            options?: Parameters<typeof client.CropImage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.CropImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDateTimeDifferenceKey() {
  return ['DateTimeDifference', '/DateTimeDifference', 'POST'] as const
}

export function usePostDateTimeDifference<
  TError = Exclude<Awaited<ReturnType<typeof client.DateTimeDifference.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DateTimeDifference.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DateTimeDifference.post>[0]
      options?: Parameters<typeof client.DateTimeDifference.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDateTimeDifferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DateTimeDifference.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DateTimeDifference.post>[0]
        options?: Parameters<typeof client.DateTimeDifference.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DateTimeDifference.post>[0]
            options?: Parameters<typeof client.DateTimeDifference.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DateTimeDifference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDateTimeInfoKey() {
  return ['DateTimeInfo', '/DateTimeInfo', 'POST'] as const
}

export function usePostDateTimeInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.DateTimeInfo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DateTimeInfo.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DateTimeInfo.post>[0]
      options?: Parameters<typeof client.DateTimeInfo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDateTimeInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DateTimeInfo.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DateTimeInfo.post>[0]
        options?: Parameters<typeof client.DateTimeInfo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DateTimeInfo.post>[0]
            options?: Parameters<typeof client.DateTimeInfo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DateTimeInfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDecodeStringKey() {
  return ['DecodeString', '/DecodeString', 'POST'] as const
}

export function usePostDecodeString<
  TError = Exclude<Awaited<ReturnType<typeof client.DecodeString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.DecodeString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.DecodeString.post>[0]
      options?: Parameters<typeof client.DecodeString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDecodeStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.DecodeString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.DecodeString.post>[0]
        options?: Parameters<typeof client.DecodeString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.DecodeString.post>[0]
            options?: Parameters<typeof client.DecodeString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.DecodeString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEncodeStringKey() {
  return ['EncodeString', '/EncodeString', 'POST'] as const
}

export function usePostEncodeString<
  TError = Exclude<Awaited<ReturnType<typeof client.EncodeString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.EncodeString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.EncodeString.post>[0]
      options?: Parameters<typeof client.EncodeString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEncodeStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.EncodeString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.EncodeString.post>[0]
        options?: Parameters<typeof client.EncodeString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.EncodeString.post>[0]
            options?: Parameters<typeof client.EncodeString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.EncodeString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFileToStringKey() {
  return ['FileToString', '/FileToString', 'POST'] as const
}

export function usePostFileToString<
  TError = Exclude<Awaited<ReturnType<typeof client.FileToString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.FileToString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.FileToString.post>[0]
      options?: Parameters<typeof client.FileToString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFileToStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.FileToString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.FileToString.post>[0]
        options?: Parameters<typeof client.FileToString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.FileToString.post>[0]
            options?: Parameters<typeof client.FileToString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.FileToString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilterCollectionKey() {
  return ['FilterCollection', '/FilterCollection', 'POST'] as const
}

export function usePostFilterCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.FilterCollection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.FilterCollection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.FilterCollection.post>[0]
      options?: Parameters<typeof client.FilterCollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilterCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.FilterCollection.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.FilterCollection.post>[0]
        options?: Parameters<typeof client.FilterCollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.FilterCollection.post>[0]
            options?: Parameters<typeof client.FilterCollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.FilterCollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFlipImageKey() {
  return ['FlipImage', '/FlipImage', 'POST'] as const
}

export function usePostFlipImage<
  TError = Exclude<Awaited<ReturnType<typeof client.FlipImage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.FlipImage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.FlipImage.post>[0]
      options?: Parameters<typeof client.FlipImage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFlipImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.FlipImage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.FlipImage.post>[0]
        options?: Parameters<typeof client.FlipImage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.FlipImage.post>[0]
            options?: Parameters<typeof client.FlipImage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.FlipImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFormatCurrencyKey() {
  return ['FormatCurrency', '/FormatCurrency', 'POST'] as const
}

export function usePostFormatCurrency<
  TError = Exclude<Awaited<ReturnType<typeof client.FormatCurrency.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.FormatCurrency.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.FormatCurrency.post>[0]
      options?: Parameters<typeof client.FormatCurrency.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFormatCurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.FormatCurrency.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.FormatCurrency.post>[0]
        options?: Parameters<typeof client.FormatCurrency.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.FormatCurrency.post>[0]
            options?: Parameters<typeof client.FormatCurrency.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.FormatCurrency.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFormatDateTimeKey() {
  return ['FormatDateTime', '/FormatDateTime', 'POST'] as const
}

export function usePostFormatDateTime<
  TError = Exclude<Awaited<ReturnType<typeof client.FormatDateTime.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.FormatDateTime.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.FormatDateTime.post>[0]
      options?: Parameters<typeof client.FormatDateTime.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFormatDateTimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.FormatDateTime.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.FormatDateTime.post>[0]
        options?: Parameters<typeof client.FormatDateTime.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.FormatDateTime.post>[0]
            options?: Parameters<typeof client.FormatDateTime.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.FormatDateTime.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGenerateGuidKey() {
  return ['GenerateGuid', '/GenerateGuid', 'POST'] as const
}

export function usePostGenerateGuid<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateGuid.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GenerateGuid.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GenerateGuid.post>[0]
      options?: Parameters<typeof client.GenerateGuid.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenerateGuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GenerateGuid.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GenerateGuid.post>[0]
        options?: Parameters<typeof client.GenerateGuid.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GenerateGuid.post>[0]
            options?: Parameters<typeof client.GenerateGuid.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GenerateGuid.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGenerateHashKey() {
  return ['GenerateHash', '/GenerateHash', 'POST'] as const
}

export function usePostGenerateHash<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateHash.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GenerateHash.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GenerateHash.post>[0]
      options?: Parameters<typeof client.GenerateHash.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenerateHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GenerateHash.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GenerateHash.post>[0]
        options?: Parameters<typeof client.GenerateHash.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GenerateHash.post>[0]
            options?: Parameters<typeof client.GenerateHash.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GenerateHash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGenerateQRCodeKey() {
  return ['GenerateQRCode', '/GenerateQRCode', 'POST'] as const
}

export function usePostGenerateQRCode<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateQRCode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GenerateQRCode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GenerateQRCode.post>[0]
      options?: Parameters<typeof client.GenerateQRCode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenerateQRCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GenerateQRCode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GenerateQRCode.post>[0]
        options?: Parameters<typeof client.GenerateQRCode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GenerateQRCode.post>[0]
            options?: Parameters<typeof client.GenerateQRCode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GenerateQRCode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJSONtoCSVKey() {
  return ['JSONtoCSV', '/JSONtoCSV', 'POST'] as const
}

export function usePostJSONtoCSV<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoCSV.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.JSONtoCSV.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.JSONtoCSV.post>[0]
      options?: Parameters<typeof client.JSONtoCSV.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJSONtoCSVKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.JSONtoCSV.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.JSONtoCSV.post>[0]
        options?: Parameters<typeof client.JSONtoCSV.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.JSONtoCSV.post>[0]
            options?: Parameters<typeof client.JSONtoCSV.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.JSONtoCSV.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJSONtoHTMLKey() {
  return ['JSONtoHTML', '/JSONtoHTML', 'POST'] as const
}

export function usePostJSONtoHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoHTML.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.JSONtoHTML.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.JSONtoHTML.post>[0]
      options?: Parameters<typeof client.JSONtoHTML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJSONtoHTMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.JSONtoHTML.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.JSONtoHTML.post>[0]
        options?: Parameters<typeof client.JSONtoHTML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.JSONtoHTML.post>[0]
            options?: Parameters<typeof client.JSONtoHTML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.JSONtoHTML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJSONtoXMLKey() {
  return ['JSONtoXML', '/JSONtoXML', 'POST'] as const
}

export function usePostJSONtoXML<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoXML.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.JSONtoXML.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.JSONtoXML.post>[0]
      options?: Parameters<typeof client.JSONtoXML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJSONtoXMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.JSONtoXML.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.JSONtoXML.post>[0]
        options?: Parameters<typeof client.JSONtoXML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.JSONtoXML.post>[0]
            options?: Parameters<typeof client.JSONtoXML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.JSONtoXML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJoinStringsKey() {
  return ['JoinStrings', '/JoinStrings', 'POST'] as const
}

export function usePostJoinStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.JoinStrings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.JoinStrings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.JoinStrings.post>[0]
      options?: Parameters<typeof client.JoinStrings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJoinStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.JoinStrings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.JoinStrings.post>[0]
        options?: Parameters<typeof client.JoinStrings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.JoinStrings.post>[0]
            options?: Parameters<typeof client.JoinStrings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.JoinStrings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketIndexKey() {
  return ['MarketIndex', '/MarketIndex', 'POST'] as const
}

export function usePostMarketIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.MarketIndex.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.MarketIndex.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.MarketIndex.post>[0]
      options?: Parameters<typeof client.MarketIndex.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.MarketIndex.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.MarketIndex.post>[0]
        options?: Parameters<typeof client.MarketIndex.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.MarketIndex.post>[0]
            options?: Parameters<typeof client.MarketIndex.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.MarketIndex.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueryJSONKey() {
  return ['QueryJSON', '/QueryJSON', 'POST'] as const
}

export function usePostQueryJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.QueryJSON.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.QueryJSON.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.QueryJSON.post>[0]
      options?: Parameters<typeof client.QueryJSON.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryJSONKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.QueryJSON.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.QueryJSON.post>[0]
        options?: Parameters<typeof client.QueryJSON.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.QueryJSON.post>[0]
            options?: Parameters<typeof client.QueryJSON.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.QueryJSON.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueryXMLKey() {
  return ['QueryXML', '/QueryXML', 'POST'] as const
}

export function usePostQueryXML<
  TError = Exclude<Awaited<ReturnType<typeof client.QueryXML.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.QueryXML.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.QueryXML.post>[0]
      options?: Parameters<typeof client.QueryXML.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryXMLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.QueryXML.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.QueryXML.post>[0]
        options?: Parameters<typeof client.QueryXML.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.QueryXML.post>[0]
            options?: Parameters<typeof client.QueryXML.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.QueryXML.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRandomNumberKey() {
  return ['RandomNumber', '/RandomNumber', 'POST'] as const
}

export function usePostRandomNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.RandomNumber.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RandomNumber.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RandomNumber.post>[0]
      options?: Parameters<typeof client.RandomNumber.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRandomNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RandomNumber.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RandomNumber.post>[0]
        options?: Parameters<typeof client.RandomNumber.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RandomNumber.post>[0]
            options?: Parameters<typeof client.RandomNumber.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RandomNumber.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRedactStringKey() {
  return ['RedactString', '/RedactString', 'POST'] as const
}

export function usePostRedactString<
  TError = Exclude<Awaited<ReturnType<typeof client.RedactString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RedactString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RedactString.post>[0]
      options?: Parameters<typeof client.RedactString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRedactStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RedactString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RedactString.post>[0]
        options?: Parameters<typeof client.RedactString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RedactString.post>[0]
            options?: Parameters<typeof client.RedactString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RedactString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemoveFromCollectionKey() {
  return ['RemoveFromCollection', '/RemoveFromCollection', 'POST'] as const
}

export function usePostRemoveFromCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveFromCollection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RemoveFromCollection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RemoveFromCollection.post>[0]
      options?: Parameters<typeof client.RemoveFromCollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemoveFromCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.RemoveFromCollection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RemoveFromCollection.post>[0]
        options?: Parameters<typeof client.RemoveFromCollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RemoveFromCollection.post>[0]
            options?: Parameters<typeof client.RemoveFromCollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RemoveFromCollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReplaceStringKey() {
  return ['ReplaceString', '/ReplaceString', 'POST'] as const
}

export function usePostReplaceString<
  TError = Exclude<Awaited<ReturnType<typeof client.ReplaceString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ReplaceString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ReplaceString.post>[0]
      options?: Parameters<typeof client.ReplaceString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReplaceStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ReplaceString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ReplaceString.post>[0]
        options?: Parameters<typeof client.ReplaceString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ReplaceString.post>[0]
            options?: Parameters<typeof client.ReplaceString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ReplaceString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReplaceValuesInCollectionKey() {
  return ['ReplaceValuesInCollection', '/ReplaceValuesInCollection', 'POST'] as const
}

export function usePostReplaceValuesInCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ReplaceValuesInCollection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ReplaceValuesInCollection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ReplaceValuesInCollection.post>[0]
      options?: Parameters<typeof client.ReplaceValuesInCollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReplaceValuesInCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ReplaceValuesInCollection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ReplaceValuesInCollection.post>[0]
        options?: Parameters<typeof client.ReplaceValuesInCollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ReplaceValuesInCollection.post>[0]
            options?: Parameters<typeof client.ReplaceValuesInCollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ReplaceValuesInCollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResizeImageKey() {
  return ['ResizeImage', '/ResizeImage', 'POST'] as const
}

export function usePostResizeImage<
  TError = Exclude<Awaited<ReturnType<typeof client.ResizeImage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ResizeImage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ResizeImage.post>[0]
      options?: Parameters<typeof client.ResizeImage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResizeImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ResizeImage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ResizeImage.post>[0]
        options?: Parameters<typeof client.ResizeImage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ResizeImage.post>[0]
            options?: Parameters<typeof client.ResizeImage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ResizeImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRotateImageKey() {
  return ['RotateImage', '/RotateImage', 'POST'] as const
}

export function usePostRotateImage<
  TError = Exclude<Awaited<ReturnType<typeof client.RotateImage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RotateImage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RotateImage.post>[0]
      options?: Parameters<typeof client.RotateImage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRotateImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RotateImage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RotateImage.post>[0]
        options?: Parameters<typeof client.RotateImage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RotateImage.post>[0]
            options?: Parameters<typeof client.RotateImage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RotateImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoundNumberKey() {
  return ['RoundNumber', '/RoundNumber', 'POST'] as const
}

export function usePostRoundNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.RoundNumber.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.RoundNumber.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.RoundNumber.post>[0]
      options?: Parameters<typeof client.RoundNumber.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoundNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.RoundNumber.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.RoundNumber.post>[0]
        options?: Parameters<typeof client.RoundNumber.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.RoundNumber.post>[0]
            options?: Parameters<typeof client.RoundNumber.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.RoundNumber.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShortenLinkKey() {
  return ['ShortenLink', '/ShortenLink', 'POST'] as const
}

export function usePostShortenLink<
  TError = Exclude<Awaited<ReturnType<typeof client.ShortenLink.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ShortenLink.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ShortenLink.post>[0]
      options?: Parameters<typeof client.ShortenLink.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShortenLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ShortenLink.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ShortenLink.post>[0]
        options?: Parameters<typeof client.ShortenLink.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ShortenLink.post>[0]
            options?: Parameters<typeof client.ShortenLink.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ShortenLink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSortCollectionKey() {
  return ['SortCollection', '/SortCollection', 'POST'] as const
}

export function usePostSortCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.SortCollection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SortCollection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SortCollection.post>[0]
      options?: Parameters<typeof client.SortCollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSortCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SortCollection.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SortCollection.post>[0]
        options?: Parameters<typeof client.SortCollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SortCollection.post>[0]
            options?: Parameters<typeof client.SortCollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SortCollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSpeechToTextKey() {
  return ['SpeechToText', '/SpeechToText', 'POST'] as const
}

export function usePostSpeechToText<
  TError = Exclude<Awaited<ReturnType<typeof client.SpeechToText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SpeechToText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SpeechToText.post>[0]
      options?: Parameters<typeof client.SpeechToText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpeechToTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SpeechToText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SpeechToText.post>[0]
        options?: Parameters<typeof client.SpeechToText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SpeechToText.post>[0]
            options?: Parameters<typeof client.SpeechToText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SpeechToText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSplitCollectionKey() {
  return ['SplitCollection', '/SplitCollection', 'POST'] as const
}

export function usePostSplitCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.SplitCollection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SplitCollection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SplitCollection.post>[0]
      options?: Parameters<typeof client.SplitCollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSplitCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SplitCollection.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SplitCollection.post>[0]
        options?: Parameters<typeof client.SplitCollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SplitCollection.post>[0]
            options?: Parameters<typeof client.SplitCollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SplitCollection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSplitStringKey() {
  return ['SplitString', '/SplitString', 'POST'] as const
}

export function usePostSplitString<
  TError = Exclude<Awaited<ReturnType<typeof client.SplitString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SplitString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SplitString.post>[0]
      options?: Parameters<typeof client.SplitString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSplitStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SplitString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SplitString.post>[0]
        options?: Parameters<typeof client.SplitString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SplitString.post>[0]
            options?: Parameters<typeof client.SplitString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SplitString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStandardDeviationKey() {
  return ['StandardDeviation', '/StandardDeviation', 'POST'] as const
}

export function usePostStandardDeviation<
  TError = Exclude<Awaited<ReturnType<typeof client.StandardDeviation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StandardDeviation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StandardDeviation.post>[0]
      options?: Parameters<typeof client.StandardDeviation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStandardDeviationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StandardDeviation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StandardDeviation.post>[0]
        options?: Parameters<typeof client.StandardDeviation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StandardDeviation.post>[0]
            options?: Parameters<typeof client.StandardDeviation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StandardDeviation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStockPricesKey() {
  return ['StockPrices', '/StockPrices', 'POST'] as const
}

export function usePostStockPrices<
  TError = Exclude<Awaited<ReturnType<typeof client.StockPrices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StockPrices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StockPrices.post>[0]
      options?: Parameters<typeof client.StockPrices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStockPricesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StockPrices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StockPrices.post>[0]
        options?: Parameters<typeof client.StockPrices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StockPrices.post>[0]
            options?: Parameters<typeof client.StockPrices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StockPrices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStringToFileKey() {
  return ['StringToFile', '/StringToFile', 'POST'] as const
}

export function usePostStringToFile<
  TError = Exclude<Awaited<ReturnType<typeof client.StringToFile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.StringToFile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.StringToFile.post>[0]
      options?: Parameters<typeof client.StringToFile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStringToFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.StringToFile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.StringToFile.post>[0]
        options?: Parameters<typeof client.StringToFile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.StringToFile.post>[0]
            options?: Parameters<typeof client.StringToFile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.StringToFile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTextToSpeechKey() {
  return ['TextToSpeech', '/TextToSpeech', 'POST'] as const
}

export function usePostTextToSpeech<
  TError = Exclude<Awaited<ReturnType<typeof client.TextToSpeech.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TextToSpeech.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TextToSpeech.post>[0]
      options?: Parameters<typeof client.TextToSpeech.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTextToSpeechKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TextToSpeech.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TextToSpeech.post>[0]
        options?: Parameters<typeof client.TextToSpeech.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TextToSpeech.post>[0]
            options?: Parameters<typeof client.TextToSpeech.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TextToSpeech.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTranslateStringKey() {
  return ['TranslateString', '/TranslateString', 'POST'] as const
}

export function usePostTranslateString<
  TError = Exclude<Awaited<ReturnType<typeof client.TranslateString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TranslateString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TranslateString.post>[0]
      options?: Parameters<typeof client.TranslateString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTranslateStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TranslateString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TranslateString.post>[0]
        options?: Parameters<typeof client.TranslateString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TranslateString.post>[0]
            options?: Parameters<typeof client.TranslateString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TranslateString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrimStringKey() {
  return ['TrimString', '/TrimString', 'POST'] as const
}

export function usePostTrimString<
  TError = Exclude<Awaited<ReturnType<typeof client.TrimString.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.TrimString.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.TrimString.post>[0]
      options?: Parameters<typeof client.TrimString.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrimStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.TrimString.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.TrimString.post>[0]
        options?: Parameters<typeof client.TrimString.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.TrimString.post>[0]
            options?: Parameters<typeof client.TrimString.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.TrimString.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostURLDecodeKey() {
  return ['URLDecode', '/URLDecode', 'POST'] as const
}

export function usePostURLDecode<
  TError = Exclude<Awaited<ReturnType<typeof client.URLDecode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.URLDecode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.URLDecode.post>[0]
      options?: Parameters<typeof client.URLDecode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostURLDecodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.URLDecode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.URLDecode.post>[0]
        options?: Parameters<typeof client.URLDecode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.URLDecode.post>[0]
            options?: Parameters<typeof client.URLDecode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.URLDecode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostURLEncodeKey() {
  return ['URLEncode', '/URLEncode', 'POST'] as const
}

export function usePostURLEncode<
  TError = Exclude<Awaited<ReturnType<typeof client.URLEncode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.URLEncode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.URLEncode.post>[0]
      options?: Parameters<typeof client.URLEncode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostURLEncodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.URLEncode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.URLEncode.post>[0]
        options?: Parameters<typeof client.URLEncode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.URLEncode.post>[0]
            options?: Parameters<typeof client.URLEncode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.URLEncode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostValidateEmailKey() {
  return ['ValidateEmail', '/ValidateEmail', 'POST'] as const
}

export function usePostValidateEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.ValidateEmail.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ValidateEmail.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ValidateEmail.post>[0]
      options?: Parameters<typeof client.ValidateEmail.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostValidateEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ValidateEmail.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ValidateEmail.post>[0]
        options?: Parameters<typeof client.ValidateEmail.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ValidateEmail.post>[0]
            options?: Parameters<typeof client.ValidateEmail.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ValidateEmail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerifyHashKey() {
  return ['VerifyHash', '/VerifyHash', 'POST'] as const
}

export function usePostVerifyHash<
  TError = Exclude<Awaited<ReturnType<typeof client.VerifyHash.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.VerifyHash.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.VerifyHash.post>[0]
      options?: Parameters<typeof client.VerifyHash.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerifyHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.VerifyHash.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.VerifyHash.post>[0]
        options?: Parameters<typeof client.VerifyHash.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.VerifyHash.post>[0]
            options?: Parameters<typeof client.VerifyHash.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.VerifyHash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWatermarkImageKey() {
  return ['WatermarkImage', '/WatermarkImage', 'POST'] as const
}

export function usePostWatermarkImage<
  TError = Exclude<Awaited<ReturnType<typeof client.WatermarkImage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.WatermarkImage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.WatermarkImage.post>[0]
      options?: Parameters<typeof client.WatermarkImage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWatermarkImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.WatermarkImage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.WatermarkImage.post>[0]
        options?: Parameters<typeof client.WatermarkImage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.WatermarkImage.post>[0]
            options?: Parameters<typeof client.WatermarkImage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.WatermarkImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorldTimeKey() {
  return ['WorldTime', '/WorldTime', 'POST'] as const
}

export function usePostWorldTime<
  TError = Exclude<Awaited<ReturnType<typeof client.WorldTime.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.WorldTime.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.WorldTime.post>[0]
      options?: Parameters<typeof client.WorldTime.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorldTimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.WorldTime.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.WorldTime.post>[0]
        options?: Parameters<typeof client.WorldTime.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.WorldTime.post>[0]
            options?: Parameters<typeof client.WorldTime.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.WorldTime.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXMLtoJSONKey() {
  return ['XMLtoJSON', '/XMLtoJSON', 'POST'] as const
}

export function usePostXMLtoJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.XMLtoJSON.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.XMLtoJSON.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.XMLtoJSON.post>[0]
      options?: Parameters<typeof client.XMLtoJSON.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXMLtoJSONKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.XMLtoJSON.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.XMLtoJSON.post>[0]
        options?: Parameters<typeof client.XMLtoJSON.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.XMLtoJSON.post>[0]
            options?: Parameters<typeof client.XMLtoJSON.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.XMLtoJSON.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
